import * as XLSX from 'xlsx';

// In-browser data engine. Mirrors the shape of the FastAPI service in
// backend/app so the existing UI can run without a server (e.g. GitHub Pages).
// Files are parsed, matched and exported entirely in the browser.

const files = new Map(); // file_id -> { filename, headers, rows }
const outputs = new Map(); // output_id -> { rows, headers }

let counter = 0;
function uid(prefix) {
  counter += 1;
  return `${prefix}_${Date.now().toString(36)}_${counter}`;
}

const SUPPORTED = ['.xlsx', '.xls', '.csv'];

function readRows(file) {
  return new Promise((resolve, reject) => {
    const lower = file.name.toLowerCase();
    if (!SUPPORTED.some((ext) => lower.endsWith(ext))) {
      reject(new Error(`${file.name} is not a supported spreadsheet`));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const workbook = XLSX.read(new Uint8Array(reader.result), { type: 'array' });
        if (!workbook.SheetNames.length) throw new Error('The workbook has no sheets');
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(sheet, { defval: '', raw: false });
        resolve(rows);
      } catch (error) {
        reject(new Error(`Could not read ${file.name}: ${error.message}`));
      }
    };
    reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
    reader.readAsArrayBuffer(file);
  });
}

function collectHeaders(rows) {
  const seen = new Set();
  const headers = [];
  for (const row of rows) {
    for (const key of Object.keys(row)) {
      if (!seen.has(key)) {
        seen.add(key);
        headers.push(key);
      }
    }
  }
  return headers;
}

function normaliseRows(rows, headers) {
  return rows.map((row) => {
    const out = {};
    for (const header of headers) {
      const value = row[header];
      out[header] = value === undefined || value === null ? '' : value;
    }
    return out;
  });
}

function uniqueValues(values) {
  const seen = new Set();
  const out = [];
  for (const value of values) {
    if (value === undefined || value === null) continue;
    const text = String(value);
    if (!text.trim() || seen.has(text)) continue;
    seen.add(text);
    out.push(text);
  }
  return out;
}

function cleanName(value) {
  const prefixes = new Set(['mr', 'mrs', 'ms', 'dr', 'prof']);
  const suffixes = new Set(['jr', 'sr', 'ii', 'iii', 'iv']);
  return String(value)
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .map((part) => part.replace(/^[.,]+|[.,]+$/g, ''))
    .filter((part) => part && !prefixes.has(part) && !suffixes.has(part))
    .join(' ');
}

function sortedTokens(value) {
  return cleanName(value).split(/\s+/).filter(Boolean).sort().join(' ');
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const aLen = a.length;
  const bLen = b.length;
  if (!aLen) return bLen;
  if (!bLen) return aLen;

  let previous = new Array(bLen + 1);
  for (let j = 0; j <= bLen; j += 1) previous[j] = j;

  for (let i = 1; i <= aLen; i += 1) {
    const current = [i];
    const charCode = a.charCodeAt(i - 1);
    for (let j = 1; j <= bLen; j += 1) {
      const cost = charCode === b.charCodeAt(j - 1) ? 0 : 1;
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
    }
    previous = current;
  }

  return previous[bLen];
}

// Token-sort similarity in the spirit of rapidfuzz's token_sort_ratio:
// normalise the tokens, sort them, then compare with a normalised edit distance.
function similarity(a, b) {
  const left = sortedTokens(a);
  const right = sortedTokens(b);
  if (!left && !right) return 0;
  if (left === right) return 1;
  const distance = levenshtein(left, right);
  const max = Math.max(left.length, right.length);
  return max === 0 ? 1 : 1 - distance / max;
}

function suggestMappings(headers) {
  const patterns = {
    isso_name: ['isso', 'name', 'full_name', 'person'],
    system_name: ['system', 'application', 'app', 'service'],
    organization: ['org', 'organization', 'department', 'dept', 'division'],
    email: ['email', 'mail', 'contact'],
    id: ['id', 'identifier', 'key', 'code'],
  };

  const suggestions = {};
  for (const [type, words] of Object.entries(patterns)) {
    const matches = [];
    for (const header of headers) {
      const lower = header.toLowerCase();
      for (const word of words) {
        if (lower.includes(word)) {
          matches.push(header);
          break;
        }
      }
    }
    if (matches.length) suggestions[type] = matches.slice(0, 3);
  }
  return suggestions;
}

function buildMapping(rule, sourceRows, targetRows, defaultThreshold) {
  const threshold = rule.fuzzy_threshold ?? defaultThreshold ?? 0.8;
  const sourceValues = uniqueValues(sourceRows.map((row) => row[rule.source_column]));
  const targetValues = uniqueValues(targetRows.map((row) => row[rule.target_column]));
  const mapping = new Map();

  if (rule.match_type === 'exact') {
    const targetSet = new Set(targetValues);
    for (const value of sourceValues) {
      if (targetSet.has(value)) mapping.set(value, value);
    }
    return mapping;
  }

  if (rule.match_type === 'custom' && rule.custom_mappings) {
    for (const [from, to] of Object.entries(rule.custom_mappings)) mapping.set(from, to);
    return mapping;
  }

  for (const sourceValue of sourceValues) {
    let best = null;
    let bestScore = -1;
    for (const targetValue of targetValues) {
      const score = similarity(sourceValue, targetValue);
      if (score > bestScore) {
        bestScore = score;
        best = targetValue;
      }
    }
    if (best !== null && bestScore >= threshold) mapping.set(sourceValue, best);
  }

  return mapping;
}

function friendlyPrefix(filename) {
  const base = String(filename || 'target').replace(/\.[^.]+$/, '');
  const cleaned = base.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return cleaned || 'target';
}

function csvCell(value) {  const text = value === undefined || value === null ? '' : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function toCsv(rows, headers) {
  const lines = [headers.map(csvCell).join(',')];
  for (const row of rows) lines.push(headers.map((header) => csvCell(row[header])).join(','));
  return lines.join('\r\n');
}

const localApi = {
  async uploadFiles(fileList) {
    const result = [];
    for (const file of fileList) {
      const rawRows = await readRows(file);
      const headers = collectHeaders(rawRows);
      if (!headers.length) throw new Error(`${file.name} appears to be empty`);

      const rows = normaliseRows(rawRows, headers);
      const fileId = uid('file');
      files.set(fileId, { filename: file.name, headers, rows });

      result.push({
        file_id: fileId,
        filename: file.name,
        headers,
        preview: rows.slice(0, 5),
        row_count: rows.length,
      });
    }
    return { files: result };
  },

  async analyzeColumns(fileIds) {
    const suggestions = fileIds.map((fileId) => {
      const file = files.get(fileId);
      return { file_id: fileId, suggested_mappings: file ? suggestMappings(file.headers) : {} };
    });
    return { suggestions };
  },

  async joinData(request) {
    const fileIds = request.file_ids || [];
    const rules = request.mapping_rules || [];
    if (!fileIds.length || !rules.length) {
      throw new Error('Files and mapping rules are required');
    }

    const base = files.get(fileIds[0]);
    if (!base) throw new Error('The base file could not be found');

    let merged = base.rows.map((row) => ({ ...row }));
    const matched = new Array(merged.length).fill(false);

    for (const rule of rules) {
      const sourceFile = files.get(rule.source_file_id) || base;
      const targetFile = files.get(rule.target_file_id);
      if (!targetFile) continue;

      const mapping = buildMapping(rule, sourceFile.rows, targetFile.rows, request.fuzzy_threshold);

      const targetLookup = new Map();
      for (const row of targetFile.rows) {
        const key = String(row[rule.target_column]);
        if (!targetLookup.has(key)) targetLookup.set(key, row);
      }

      const prefix = `${friendlyPrefix(targetFile.filename)}_`;
      merged = merged.map((row, index) => {
        const sourceValue = row[rule.source_column];
        if (sourceValue === undefined) return row;

        const targetValue = mapping.get(String(sourceValue));
        if (targetValue === undefined) return row;

        const targetRow = targetLookup.get(String(targetValue));
        if (!targetRow) return row;

        const next = { ...row };
        for (const column of Object.keys(targetRow)) {
          if (column === rule.target_column) continue;
          next[`${prefix}${column}`] = targetRow[column];
        }
        matched[index] = true;
        return next;
      });
    }

    const headers = collectHeaders(merged);
    const rows = merged.map((row) => {
      const out = {};
      for (const header of headers) {
        const value = row[header];
        out[header] = value === undefined || value === null ? '' : value;
      }
      return out;
    });

    const total = rows.length;
    const matchedCount = matched.filter(Boolean).length;

    const columnStats = {};
    for (const header of headers) {
      let nonNull = 0;
      for (const row of rows) {
        if (row[header] !== '' && row[header] !== null && row[header] !== undefined) nonNull += 1;
      }
      columnStats[header] = {
        non_null_count: nonNull,
        null_count: total - nonNull,
        coverage_percentage: total ? Math.round((nonNull / total) * 10000) / 100 : 0,
      };
    }

    const analytics = {
      total_records: total,
      source_file_counts: Object.fromEntries(
        [...files.entries()].map(([id, file]) => [id, file.rows.length])
      ),
      column_stats: columnStats,
      merge_quality: {
        match_rate: total ? Math.round((matchedCount / total) * 10000) / 100 : 0,
        total_possible_records: total,
        successfully_merged: matchedCount,
      },
    };

    const outputId = uid('out');
    outputs.set(outputId, { rows, headers });

    return {
      output_id: outputId,
      analytics,
      preview: rows.slice(0, 10),
      total_rows: total,
    };
  },

  async downloadFile(outputId, format = 'excel') {
    const output = outputs.get(outputId);
    if (!output) throw new Error('The merge result is no longer available');

    if (format === 'csv') {
      return new Blob([toCsv(output.rows, output.headers)], { type: 'text/csv;charset=utf-8;' });
    }

    const sheet = XLSX.utils.json_to_sheet(output.rows, { header: output.headers });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'Merged');
    const array = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    return new Blob([array], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
  },

  async saveTemplate() {
    return { message: 'Templates are not available in the browser version' };
  },

  async getTemplates() {
    return { templates: [] };
  },

  async healthCheck() {
    return { message: 'Mergeveil is running in your browser', status: 'healthy' };
  },
};

export default localApi;
