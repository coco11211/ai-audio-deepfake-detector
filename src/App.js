import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import AnalysisResults from './components/AnalysisResults';
import AudioVisualizer from './components/AudioVisualizer';
import LoadingSpinner from './components/LoadingSpinner';
import StatusBar from './components/StatusBar';

function App() {
  const [backendURL, setBackendURL] = useState('http://127.0.0.1:8000');
  const [backendStatus, setBackendStatus] = useState('checking');
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  // Get backend URL from Electron
  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.getBackendURL().then(url => {
        setBackendURL(url);
      });
    }
  }, []);

  // Check backend health
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch(`${backendURL}/health`);
        if (response.ok) {
          setBackendStatus('online');
        } else {
          setBackendStatus('offline');
        }
      } catch (error) {
        setBackendStatus('offline');
      }
    };

    checkBackend();
    const interval = setInterval(checkBackend, 5000);
    return () => clearInterval(interval);
  }, [backendURL]);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setAnalysisResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch(`${backendURL}/analyze`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.statusText}`);
      }

      const result = await response.json();
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis error:', error);
      setError(error.message || 'Failed to analyze audio file');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setAnalysisResult(null);
    setError(null);
  };

  const handleSaveResults = async () => {
    if (!analysisResult || !window.electronAPI) return;

    try {
      const filePath = await window.electronAPI.saveResults(analysisResult);
      if (filePath) {
        alert(`Results saved to: ${filePath}`);
      }
    } catch (error) {
      console.error('Error saving results:', error);
      alert('Failed to save results');
    }
  };

  return (
    <div className="App">
      <Header backendStatus={backendStatus} />

      <main className="main-content">
        <div className="container">
          {error && (
            <div className="error-banner fade-in">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
              <button onClick={() => setError(null)} className="error-close">×</button>
            </div>
          )}

          <FileUpload
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
            disabled={isAnalyzing}
          />

          {selectedFile && (
            <div className="action-buttons fade-in">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || backendStatus !== 'online'}
                className="btn btn-primary"
              >
                {isAnalyzing ? 'Analyzing...' : 'Analyze Audio'}
              </button>
              <button
                onClick={handleReset}
                disabled={isAnalyzing}
                className="btn btn-secondary"
              >
                Reset
              </button>
            </div>
          )}

          {isAnalyzing && (
            <LoadingSpinner message="Analyzing audio for deepfake detection..." />
          )}

          {selectedFile && !isAnalyzing && (
            <AudioVisualizer file={selectedFile} />
          )}

          {analysisResult && !isAnalyzing && (
            <AnalysisResults
              result={analysisResult}
              onSave={handleSaveResults}
            />
          )}
        </div>
      </main>

      <StatusBar
        backendStatus={backendStatus}
        fileSelected={!!selectedFile}
        analyzing={isAnalyzing}
      />
    </div>
  );
}

export default App;
