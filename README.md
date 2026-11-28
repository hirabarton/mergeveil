# Mergeveil

Merge messy spreadsheets into one clean dataset. Upload Excel or CSV files, map
the columns that should line up, and let fuzzy matching handle variations like
`Smith, John` vs `John Smith`. Then preview the result and export it.

**Live demo:** https://hirabarton.github.io/mergeveil/

The hosted build runs entirely in your browser — files are never uploaded to a
server.

## Features

- **Excel and CSV input** — `.xlsx`, `.xls` and `.csv` files up to 50 MB each.
- **Smart column suggestions** — looks for common ISSO, system, organization
  and name columns and proposes mappings.
- **Fuzzy matching** — token-sort similarity with name normalisation, so
  reordered or `Last, First` names still line up. Exact and custom matches are
  supported too.
- **Configurable threshold** — loosen or tighten matching from 50% to 100%.
- **Analytics** — match rate, per-column coverage and merged row totals.
- **Data preview** — inspect the first rows before exporting.
- **Export** — download the merged dataset as `.xlsx` or `.csv`.
- **Accessible, responsive UI** — a guided three-step workflow that works on
  phones and desktops.

## How it works

The production build uses a small in-browser engine
(`frontend/src/services/localApi.js`) built on
[SheetJS](https://sheetjs.com/):

1. Each file is parsed in the browser into rows and headers.
2. Candidate source/target values are normalised and compared with a
   token-sort edit distance.
3. Matched target columns are attached to the base rows, prefixed with the
   target file's name (for example `org_chart_Organization`).
4. Analytics and the preview are computed locally, and exports are generated
   as blobs for download.

Nothing is sent over the network. The original FastAPI/pandas backend is still
included for server-side or batch use.

## Tech stack

- **Frontend:** React 18, React Router, Tailwind CSS, SheetJS
- **Optional backend:** FastAPI, pandas, rapidfuzz, openpyxl, xlsxwriter

## Run locally

Frontend only (browser engine):

```sh
cd frontend
npm install
npm start
```

Open <http://localhost:3000>.

To use the Python backend instead, start it and point the frontend at it:

```sh
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8004 --reload
```

Then set `REACT_APP_API_URL=http://localhost:8004` in `frontend/.env.development.local`
and restart the frontend. With no API URL configured, the browser engine is used.

## Build

```sh
cd frontend
npm run build
```

The static bundle is written to `frontend/build/`. It is deployed to GitHub
Pages by `.github/workflows/pages.yml`.

## Usage

1. **Upload** — drag in two or more spreadsheets.
2. **Map columns** — confirm or edit the auto-suggested rules, choose fuzzy or
   exact matching, and set the threshold.
3. **Merge** — review the analytics and preview, then download Excel or CSV.

## Project layout

| Path | Purpose |
| --- | --- |
| `frontend/` | React app and the in-browser merge engine |
| `frontend/src/services/localApi.js` | Browser-side parsing, matching, joining and export |
| `frontend/src/services/api.js` | Chooses the browser engine or a remote backend |
| `backend/` | Optional FastAPI service |
| `api/` | Minimal serverless health stub |
| `.github/workflows/pages.yml` | Build and deploy to GitHub Pages |

## Data and privacy

In the hosted build, files are read with the browser's FileReader and kept in
memory for the current tab only. They are not uploaded, stored or logged.

## License

MIT — see [LICENSE](LICENSE).
