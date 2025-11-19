import React from 'react';
import './Header.css';

const Header = ({ backendStatus }) => {
  const statusColor = {
    online: '#10b981',
    offline: '#ef4444',
    checking: '#f59e0b'
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo-container">
            <div className="logo-icon">🎵</div>
            <div className="logo-text">
              <h1>AI Audio Deepfake Detector</h1>
              <p className="tagline">Advanced audio authenticity analysis</p>
            </div>
          </div>
        </div>
        <div className="header-right">
          <div className="backend-status">
            <div
              className="status-indicator"
              style={{ backgroundColor: statusColor[backendStatus] }}
            ></div>
            <span className="status-text">
              {backendStatus === 'online' && 'Backend Online'}
              {backendStatus === 'offline' && 'Backend Offline'}
              {backendStatus === 'checking' && 'Connecting...'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
