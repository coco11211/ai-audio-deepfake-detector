import React from 'react';
import './StatusBar.css';

const StatusBar = ({ backendStatus, fileSelected, analyzing }) => {
  return (
    <footer className="status-bar">
      <div className="status-bar-content">
        <div className="status-item">
          <span className="status-icon">🔧</span>
          <span className="status-text">
            Backend: <strong>{backendStatus}</strong>
          </span>
        </div>
        <div className="status-item">
          <span className="status-icon">📁</span>
          <span className="status-text">
            File: <strong>{fileSelected ? 'Selected' : 'None'}</strong>
          </span>
        </div>
        <div className="status-item">
          <span className="status-icon">🔍</span>
          <span className="status-text">
            Status: <strong>{analyzing ? 'Analyzing...' : 'Ready'}</strong>
          </span>
        </div>
        <div className="status-item version">
          <span className="status-text">v1.0.0</span>
        </div>
      </div>
    </footer>
  );
};

export default StatusBar;
