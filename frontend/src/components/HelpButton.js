import React, { useState } from 'react';
import { QuestionMarkCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

const HelpModal = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState('getting-started');

  if (!isOpen) return null;

  const sections = {
    'getting-started': {
      title: '🚀 Getting Started',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">
            Welcome to Mergeveil! Follow these simple steps to merge your Excel files:
          </p>
          <ol className="list-decimal list-inside space-y-3 text-gray-600">
            <li><strong>Upload Files:</strong> Drag & drop Excel files (.xlsx, .xls, .csv)</li>
            <li><strong>Map Columns:</strong> Define how columns should be matched between files</li>
            <li><strong>Review & Download:</strong> Get your merged results with analytics</li>
          </ol>
        </div>
      )
    },
    'file-upload': {
      title: '📤 File Upload',
      content: (
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">Supported Formats:</h4>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Excel files (.xlsx, .xls)</li>
            <li>CSV files (.csv)</li>
            <li>Maximum 50MB per file</li>
            <li>Minimum 2 files required</li>
          </ul>
          <h4 className="font-medium text-gray-900 mt-4">How to Upload:</h4>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Drag files directly into the upload area</li>
            <li>Click the upload area to browse files</li>
            <li>Multiple files can be selected at once</li>
            <li>Preview data appears after upload</li>
          </ul>
        </div>
      )
    },
    'column-mapping': {
      title: '🔗 Column Mapping',
      content: (
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">Creating Mapping Rules:</h4>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li><strong>Source File:</strong> File containing data to match FROM</li>
            <li><strong>Source Column:</strong> Column to use as matching key</li>
            <li><strong>Target File:</strong> File to enrich with additional data</li>
            <li><strong>Target Column:</strong> Column to match AGAINST</li>
          </ul>
          <h4 className="font-medium text-gray-900 mt-4">Match Types:</h4>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li><strong>Fuzzy Match:</strong> Handles variations like "Smith, John" ↔ "John Smith"</li>
            <li><strong>Exact Match:</strong> Requires perfect string matches</li>
            <li><strong>Custom Mapping:</strong> Define specific value mappings</li>
          </ul>
          <h4 className="font-medium text-gray-900 mt-4">Fuzzy Threshold:</h4>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li><strong>80%:</strong> Recommended for most cases</li>
            <li><strong>Higher:</strong> More strict matching</li>
            <li><strong>Lower:</strong> More flexible matching</li>
          </ul>
        </div>
      )
    },
    'examples': {
      title: '🎯 Examples',
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900">ISSO Data + Org Chart</h4>
            <p className="text-blue-800 text-sm mt-2">
              Match system data containing "ISSO_Name" with employee directory "Full_Name" 
              to enrich with contact information.
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-medium text-green-900">Customer Data Merge</h4>
            <p className="text-green-800 text-sm mt-2">
              Combine sales leads with customer database using company names 
              to get complete contact details.
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-medium text-purple-900">Inventory Matching</h4>
            <p className="text-purple-800 text-sm mt-2">
              Match product codes between different systems to consolidate 
              inventory data across departments.
            </p>
          </div>
        </div>
      )
    },
    'troubleshooting': {
      title: '🛠️ Troubleshooting',
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-red-900">Low Match Rate?</h4>
              <p className="text-gray-600 text-sm">Try lowering the fuzzy threshold or check for formatting differences.</p>
            </div>
            <div>
              <h4 className="font-medium text-red-900">Too Many False Matches?</h4>
              <p className="text-gray-600 text-sm">Increase the fuzzy threshold or switch to exact matching.</p>
            </div>
            <div>
              <h4 className="font-medium text-red-900">Missing Matches?</h4>
              <p className="text-gray-600 text-sm">Check for extra spaces, different formatting, or typos in your data.</p>
            </div>
            <div>
              <h4 className="font-medium text-red-900">Upload Errors?</h4>
              <p className="text-gray-600 text-sm">Verify file format, size limits, and that files aren't corrupted.</p>
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-medium text-yellow-900">💡 Pro Tip</h4>
            <p className="text-yellow-800 text-sm">
              Start with a small test dataset to verify your mapping rules before processing large files.
            </p>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Mergeveil Help Guide</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex h-[calc(80vh-80px)]">
          {/* Sidebar */}
          <div className="w-64 bg-gray-50 border-r overflow-y-auto">
            <nav className="p-4 space-y-2">
              {Object.entries(sections).map(([key, section]) => (
                <button
                  key={key}
                  onClick={() => setActiveSection(key)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    activeSection === key
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {sections[activeSection].title}
            </h3>
            <div className="prose max-w-none">
              {sections[activeSection].content}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6 bg-gray-50">
          <p className="text-sm text-gray-600 text-center">
            Need more help? Check the full USER_GUIDE.md in the project directory.
          </p>
        </div>
      </div>
    </div>
  );
};

const HelpButton = () => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-40"
        title="Help & Instructions"
      >
        <QuestionMarkCircleIcon className="h-6 w-6" />
      </button>
      
      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </>
  );
};

export default HelpButton;