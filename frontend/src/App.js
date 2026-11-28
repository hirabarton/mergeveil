import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ColumnMapping from './components/ColumnMapping';
import MergeResults from './components/MergeResults';
import HelpButton from './components/HelpButton';
import './App.css';

function App() {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [mappingRules, setMappingRules] = useState([]);
  const [mergeResults, setMergeResults] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  const handleFilesUploaded = (files) => {
    setUploadedFiles(files);
    setCurrentStep(2);
  };

  const handleMappingComplete = (rules) => {
    setMappingRules(rules);
    setCurrentStep(3);
  };

  const handleMergeComplete = (results) => {
    setMergeResults(results);
  };

  const resetToStart = () => {
    setUploadedFiles([]);
    setMappingRules([]);
    setMergeResults(null);
    setCurrentStep(1);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
        
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={
              <div className="space-y-8">
                {/* Progress Steps */}
                <div className="flex items-center justify-center space-x-8 mb-8">
                  <div className={`flex items-center space-x-2 ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                      1
                    </div>
                    <span className="font-medium">Upload Files</span>
                  </div>
                  
                  <div className={`w-12 h-1 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                  
                  <div className={`flex items-center space-x-2 ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                      2
                    </div>
                    <span className="font-medium">Map Columns</span>
                  </div>
                  
                  <div className={`w-12 h-1 ${currentStep >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                  
                  <div className={`flex items-center space-x-2 ${currentStep >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                      3
                    </div>
                    <span className="font-medium">Merge & Results</span>
                  </div>
                </div>

                {/* Step Content */}
                {currentStep === 1 && (
                  <FileUpload onFilesUploaded={handleFilesUploaded} />
                )}
                
                {currentStep === 2 && (
                  <ColumnMapping 
                    files={uploadedFiles}
                    onMappingComplete={handleMappingComplete}
                    onBack={() => setCurrentStep(1)}
                  />
                )}
                
                {currentStep === 3 && (
                  <MergeResults 
                    files={uploadedFiles}
                    mappingRules={mappingRules}
                    results={mergeResults}
                    onMergeComplete={handleMergeComplete}
                    onBack={() => setCurrentStep(2)}
                    onReset={resetToStart}
                  />
                )}
              </div>
            } />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="bg-gray-50 border-t mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-sm text-gray-500">
              © 2025 Hira Barton · Files are processed locally in your browser.
            </div>
          </div>
        </footer>
        
        {/* Help Button */}
        <HelpButton />
        
        {/* Toast Notifications */}
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;