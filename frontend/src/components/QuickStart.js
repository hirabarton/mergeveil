import React from 'react';
import { DocumentTextIcon, CloudArrowUpIcon, Cog6ToothIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

const QuickStart = () => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
      <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
        <DocumentTextIcon className="h-5 w-5 mr-2" />
        Quick Start Guide
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <CloudArrowUpIcon className="h-6 w-6 text-blue-600" />
          </div>
          <h4 className="font-medium text-blue-900 mb-2">1. Upload Files</h4>
          <p className="text-sm text-blue-700">
            Drag & drop your Excel files (.xlsx, .xls, .csv)
          </p>
        </div>
        
        <div className="text-center">
          <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <Cog6ToothIcon className="h-6 w-6 text-blue-600" />
          </div>
          <h4 className="font-medium text-blue-900 mb-2">2. Map Columns</h4>
          <p className="text-sm text-blue-700">
            Define how columns should match between files
          </p>
        </div>
        
        <div className="text-center">
          <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <DocumentTextIcon className="h-6 w-6 text-blue-600" />
          </div>
          <h4 className="font-medium text-blue-900 mb-2">3. Review Results</h4>
          <p className="text-sm text-blue-700">
            Check analytics and preview merged data
          </p>
        </div>
        
        <div className="text-center">
          <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <ArrowDownTrayIcon className="h-6 w-6 text-blue-600" />
          </div>
          <h4 className="font-medium text-blue-900 mb-2">4. Download</h4>
          <p className="text-sm text-blue-700">
            Get your merged Excel file with enriched data
          </p>
        </div>
      </div>
      
      <div className="mt-6 p-4 bg-blue-100 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>💡 Pro Tip:</strong> Start with small test files to familiarize yourself with the column mapping process. 
          Use fuzzy matching (80% threshold) for handling name variations like "Smith, John" vs "John Smith".
        </p>
      </div>
    </div>
  );
};

export default QuickStart;