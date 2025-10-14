import React, { useState, useEffect } from 'react';
import { PlusIcon, TrashIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-hot-toast';
import apiService from '../services/api';

const ColumnMapping = ({ files, onMappingComplete, onBack }) => {
  const [mappingRules, setMappingRules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fuzzyThreshold, setFuzzyThreshold] = useState(0.8);

  const analyzeMappingSuggestions = async () => {
    setLoading(true);
    try {
      const fileIds = files.map(f => f.file_id);
      const result = await apiService.analyzeColumns(fileIds);
      
      // Auto-create some initial mapping rules based on suggestions
      generateInitialMappings(result.suggestions);
    } catch (error) {
      console.error('Error analyzing columns:', error);
      toast.error('Failed to analyze columns');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (files.length > 0) {
      analyzeMappingSuggestions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  const generateInitialMappings = (suggestions) => {
    const initialRules = [];
    
    // Create mappings between first two files if available
    if (files.length >= 2) {
      const sourceFile = files[0];
      const targetFile = files[1];
      
      // Look for common column patterns
      const commonPatterns = ['name', 'isso', 'organization', 'system'];
      
      commonPatterns.forEach(pattern => {
        const sourceCol = sourceFile.headers.find(h => 
          h.toLowerCase().includes(pattern)
        );
        const targetCol = targetFile.headers.find(h => 
          h.toLowerCase().includes(pattern)
        );
        
        if (sourceCol && targetCol) {
          initialRules.push({
            id: Date.now() + Math.random(),
            source_file_id: sourceFile.file_id,
            source_column: sourceCol,
            target_file_id: targetFile.file_id,
            target_column: targetCol,
            match_type: 'fuzzy',
            fuzzy_threshold: fuzzyThreshold
          });
        }
      });
    }
    
    setMappingRules(initialRules);
  };

  const addMappingRule = () => {
    const newRule = {
      id: Date.now(),
      source_file_id: files[0]?.file_id || '',
      source_column: '',
      target_file_id: files[1]?.file_id || '',
      target_column: '',
      match_type: 'fuzzy',
      fuzzy_threshold: fuzzyThreshold
    };
    setMappingRules(prev => [...prev, newRule]);
  };

  const updateMappingRule = (id, field, value) => {
    setMappingRules(prev => prev.map(rule => 
      rule.id === id ? { ...rule, [field]: value } : rule
    ));
  };

  const removeMappingRule = (id) => {
    setMappingRules(prev => prev.filter(rule => rule.id !== id));
  };

  const getFileById = (fileId) => {
    return files.find(f => f.file_id === fileId);
  };

  const getColumnsForFile = (fileId) => {
    const file = getFileById(fileId);
    return file ? file.headers : [];
  };

  const handleContinue = () => {
    if (mappingRules.length === 0) {
      toast.error('Please create at least one mapping rule');
      return;
    }

    // Validate mapping rules
    const invalidRules = mappingRules.filter(rule => 
      !rule.source_file_id || !rule.source_column || 
      !rule.target_file_id || !rule.target_column
    );

    if (invalidRules.length > 0) {
      toast.error('Please complete all mapping rules');
      return;
    }

    onMappingComplete(mappingRules);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Column Mapping</h2>
        <p className="mt-2 text-lg text-gray-600">
          Define how columns should be matched between your files
        </p>
      </div>

      {/* Fuzzy Threshold Setting */}
      <div className="bg-white p-6 rounded-lg border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Matching Settings</h3>
          <button
            onClick={analyzeMappingSuggestions}
            disabled={loading}
            className="flex items-center space-x-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            <ArrowPathIcon className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Suggestions</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fuzzy Match Threshold
            </label>
            <input
              type="range"
              min="0.5"
              max="1"
              step="0.05"
              value={fuzzyThreshold}
              onChange={(e) => setFuzzyThreshold(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Loose (0.5)</span>
              <span className="font-medium">{(fuzzyThreshold * 100).toFixed(0)}%</span>
              <span>Strict (1.0)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mapping Rules */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Mapping Rules</h3>
          <button
            onClick={addMappingRule}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <PlusIcon className="h-4 w-4" />
            <span>Add Rule</span>
          </button>
        </div>

        {mappingRules.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <p className="text-gray-500">No mapping rules defined yet</p>
            <button
              onClick={addMappingRule}
              className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              Create your first mapping rule
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {mappingRules.map((rule, index) => (
              <div key={rule.id} className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900">Rule #{index + 1}</h4>
                  <button
                    onClick={() => removeMappingRule(rule.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {/* Source File */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Source File
                    </label>
                    <select
                      value={rule.source_file_id}
                      onChange={(e) => updateMappingRule(rule.id, 'source_file_id', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select file...</option>
                      {files.map(file => (
                        <option key={file.file_id} value={file.file_id}>
                          {file.filename}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Source Column */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Source Column
                    </label>
                    <select
                      value={rule.source_column}
                      onChange={(e) => updateMappingRule(rule.id, 'source_column', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      disabled={!rule.source_file_id}
                    >
                      <option value="">Select column...</option>
                      {getColumnsForFile(rule.source_file_id).map(col => (
                        <option key={col} value={col}>{col}</option>
                      ))}
                    </select>
                  </div>

                  {/* Target File */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Target File
                    </label>
                    <select
                      value={rule.target_file_id}
                      onChange={(e) => updateMappingRule(rule.id, 'target_file_id', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select file...</option>
                      {files.filter(f => f.file_id !== rule.source_file_id).map(file => (
                        <option key={file.file_id} value={file.file_id}>
                          {file.filename}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Target Column */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Target Column
                    </label>
                    <select
                      value={rule.target_column}
                      onChange={(e) => updateMappingRule(rule.id, 'target_column', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      disabled={!rule.target_file_id}
                    >
                      <option value="">Select column...</option>
                      {getColumnsForFile(rule.target_file_id).map(col => (
                        <option key={col} value={col}>{col}</option>
                      ))}
                    </select>
                  </div>

                  {/* Match Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Match Type
                    </label>
                    <select
                      value={rule.match_type}
                      onChange={(e) => updateMappingRule(rule.id, 'match_type', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="fuzzy">Fuzzy Match</option>
                      <option value="exact">Exact Match</option>
                      <option value="custom">Custom Mapping</option>
                    </select>
                  </div>
                </div>

                {/* Preview of selected columns */}
                {rule.source_file_id && rule.source_column && rule.target_file_id && rule.target_column && (
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-sm font-medium text-gray-700 mb-2">Source Preview</h5>
                      <div className="bg-gray-50 p-3 rounded border max-h-32 overflow-y-auto">
                        {getFileById(rule.source_file_id)?.preview.slice(0, 5).map((row, idx) => (
                          <div key={idx} className="text-sm text-gray-600 truncate">
                            {row[rule.source_column] || '(empty)'}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-gray-700 mb-2">Target Preview</h5>
                      <div className="bg-gray-50 p-3 rounded border max-h-32 overflow-y-auto">
                        {getFileById(rule.target_file_id)?.preview.slice(0, 5).map((row, idx) => (
                          <div key={idx} className="text-sm text-gray-600 truncate">
                            {row[rule.target_column] || '(empty)'}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Back to Upload
        </button>
        <button
          onClick={handleContinue}
          disabled={mappingRules.length === 0}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Merge
        </button>
      </div>
    </div>
  );
};

export default ColumnMapping;