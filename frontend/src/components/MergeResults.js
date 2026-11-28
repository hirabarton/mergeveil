import React, { useState, useEffect } from 'react';
import { CloudArrowDownIcon, ArrowPathIcon, ChartBarIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-hot-toast';
import { saveAs } from 'file-saver';
import apiService from '../services/api';

const MergeResults = ({ files, mappingRules, results, onMergeComplete, onBack, onReset }) => {
  const [merging, setMerging] = useState(false);
  const [mergeResults, setMergeResults] = useState(results);
  const [downloading, setDownloading] = useState(false);
  const [previewData, setPreviewData] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    if (!mergeResults) {
      performMerge();
    } else {
      setPreviewData(mergeResults.preview || []);
      setAnalytics(mergeResults.analytics || null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const performMerge = async () => {
    setMerging(true);
    try {
      const joinRequest = {
        file_ids: files.map(f => f.file_id),
        mapping_rules: mappingRules.map(rule => ({
          source_file_id: rule.source_file_id,
          source_column: rule.source_column,
          target_file_id: rule.target_file_id,
          target_column: rule.target_column,
          match_type: rule.match_type,
          fuzzy_threshold: rule.fuzzy_threshold || 0.8
        })),
        fuzzy_threshold: 0.8,
        merge_strategy: 'left'
      };

      const result = await apiService.joinData(joinRequest);
      setMergeResults(result);
      setPreviewData(result.preview || []);
      setAnalytics(result.analytics || null);
      onMergeComplete(result);
      toast.success('Files merged successfully!');
    } catch (error) {
      console.error('Merge error:', error);
      toast.error('Failed to merge files. Please check your mapping rules.');
    } finally {
      setMerging(false);
    }
  };

  const downloadResults = async (format = 'excel') => {
    if (!mergeResults?.output_id) {
      toast.error('No merge results available to download');
      return;
    }

    setDownloading(true);
    try {
      const blob = await apiService.downloadFile(mergeResults.output_id, format);
      const filename = `merged_data_${new Date().toISOString().split('T')[0]}.${format === 'excel' ? 'xlsx' : 'csv'}`;
      saveAs(blob, filename);
      toast.success(`Downloaded ${filename}`);
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download file');
    } finally {
      setDownloading(false);
    }
  };

  // Utility functions (currently unused but kept for future features)
  // eslint-disable-next-line no-unused-vars
  const getConfidenceClass = (score) => {
    if (score >= 0.85) return 'confidence-high';
    if (score >= 0.65) return 'confidence-medium';
    return 'confidence-low';
  };

  // eslint-disable-next-line no-unused-vars
  const formatPercentage = (value) => {
    return `${(value * 100).toFixed(1)}%`;
  };

  if (merging) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center space-x-3 text-blue-600">
          <ArrowPathIcon className="h-8 w-8 animate-spin" />
          <div>
            <h3 className="text-lg font-medium">Merging Files</h3>
            <p className="text-sm text-gray-500">
              Applying fuzzy matching and merging your data...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Merge Results</h2>
        <p className="mt-2 text-lg text-gray-600">
          Review your merged data and download the results
        </p>
      </div>

      {/* Analytics Summary */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center space-x-3">
              <ChartBarIcon className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {mergeResults?.total_rows || 0}
                </p>
                <p className="text-sm text-gray-500">Total Records</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-bold">✓</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {analytics.merge_quality?.match_rate || 0}%
                </p>
                <p className="text-sm text-gray-500">Match Rate</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center space-x-3">
              <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {Object.keys(analytics.column_stats || {}).length}
                </p>
                <p className="text-sm text-gray-500">Merged Columns</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Column Coverage Details */}
      {analytics?.column_stats && (
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Column Coverage</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(analytics.column_stats).map(([column, stats]) => (
              <div key={column} className="border rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-900 truncate flex-1">{column}</h4>
                  <span className="text-sm text-gray-500 ml-2">
                    {stats.coverage_percentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${stats.coverage_percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {stats.non_null_count} of {stats.non_null_count + stats.null_count} records
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Data Preview */}
      {previewData.length > 0 && (
        <div className="bg-white rounded-lg border">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-medium text-gray-900">Data Preview</h3>
            <p className="text-sm text-gray-500">
              Showing first 10 rows of {mergeResults?.total_rows || 0} total records
            </p>
          </div>
          <div className="table-container">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50 sticky-header">
                <tr>
                  {previewData[0] && Object.keys(previewData[0]).map((column) => (
                    <th
                      key={column}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {previewData.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    {Object.values(row).map((value, colIndex) => (
                      <td
                        key={colIndex}
                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                      >
                        <div className="max-w-xs truncate" title={value}>
                          {value || '-'}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Download Options */}
      <div className="bg-white p-6 rounded-lg border">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Download Results</h3>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => downloadResults('excel')}
            disabled={downloading || !mergeResults?.output_id}
            className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CloudArrowDownIcon className="h-5 w-5" />
            <span>Download Excel</span>
          </button>
          
          <button
            onClick={() => downloadResults('csv')}
            disabled={downloading || !mergeResults?.output_id}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CloudArrowDownIcon className="h-5 w-5" />
            <span>Download CSV</span>
          </button>
        </div>
        
        {downloading && (
          <div className="mt-4 flex items-center space-x-2 text-blue-600">
            <ArrowPathIcon className="h-4 w-4 animate-spin" />
            <span className="text-sm">Preparing download...</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Back to Mapping
        </button>
        
        <div className="flex space-x-4">
          <button
            onClick={performMerge}
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
          >
            Re-run Merge
          </button>
          <button
            onClick={onReset}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Start New Merge
          </button>
        </div>
      </div>
    </div>
  );
};

export default MergeResults;