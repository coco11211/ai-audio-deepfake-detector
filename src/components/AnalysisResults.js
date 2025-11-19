import React from 'react';
import './AnalysisResults.css';

const AnalysisResults = ({ result, onSave }) => {
  const {
    filename,
    is_deepfake,
    confidence,
    deepfake_probability,
    authentic_probability,
    metadata,
    message
  } = result;

  const confidencePercentage = (confidence * 100).toFixed(1);
  const deepfakePercentage = (deepfake_probability * 100).toFixed(1);
  const authenticPercentage = (authentic_probability * 100).toFixed(1);

  return (
    <div className="analysis-results fade-in">
      <div className="results-header">
        <h2>Analysis Results</h2>
        {window.electronAPI && (
          <button onClick={onSave} className="save-btn">
            💾 Save Results
          </button>
        )}
      </div>

      <div className={`verdict-card ${is_deepfake ? 'deepfake' : 'authentic'}`}>
        <div className="verdict-icon">
          {is_deepfake ? '⚠️' : '✓'}
        </div>
        <div className="verdict-content">
          <h3>{is_deepfake ? 'Deepfake Detected' : 'Authentic Audio'}</h3>
          <p className="verdict-message">{message}</p>
        </div>
        <div className="confidence-badge">
          <div className="confidence-value">{confidencePercentage}%</div>
          <div className="confidence-label">Confidence</div>
        </div>
      </div>

      <div className="results-grid">
        <div className="result-card">
          <h4>File Information</h4>
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">Filename:</span>
              <span className="info-value">{filename}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Duration:</span>
              <span className="info-value">{metadata.duration.toFixed(2)}s</span>
            </div>
            <div className="info-item">
              <span className="info-label">Sample Rate:</span>
              <span className="info-value">{metadata.sample_rate} Hz</span>
            </div>
            <div className="info-item">
              <span className="info-label">Channels:</span>
              <span className="info-value">{metadata.channels}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Format:</span>
              <span className="info-value">{metadata.format.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <div className="result-card">
          <h4>Probability Scores</h4>
          <div className="probability-bars">
            <div className="probability-item">
              <div className="probability-header">
                <span className="probability-label">Authentic</span>
                <span className="probability-value">{authenticPercentage}%</span>
              </div>
              <div className="probability-bar">
                <div
                  className="probability-fill authentic"
                  style={{ width: `${authenticPercentage}%` }}
                ></div>
              </div>
            </div>
            <div className="probability-item">
              <div className="probability-header">
                <span className="probability-label">Deepfake</span>
                <span className="probability-value">{deepfakePercentage}%</span>
              </div>
              <div className="probability-bar">
                <div
                  className="probability-fill deepfake"
                  style={{ width: `${deepfakePercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="result-card features-card">
        <h4>Audio Features Analysis</h4>
        <div className="features-grid">
          {Object.entries(result.features).slice(0, 12).map(([key, value]) => (
            <div key={key} className="feature-item">
              <span className="feature-name">{key.replace(/_/g, ' ')}</span>
              <span className="feature-value">{typeof value === 'number' ? value.toFixed(4) : value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalysisResults;
