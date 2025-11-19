import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import './FileUpload.css';

const FileUpload = ({ onFileSelect, selectedFile, disabled }) => {
  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles && acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.wav', '.mp3', '.flac', '.ogg', '.m4a']
    },
    maxFiles: 1,
    disabled
  });

  const handleBrowse = async () => {
    if (window.electronAPI) {
      const filePath = await window.electronAPI.openFileDialog();
      if (filePath) {
        const buffer = await window.electronAPI.readFile(filePath);
        const blob = new Blob([buffer]);
        const file = new File([blob], filePath.split(/[\\/]/).pop(), {
          type: 'audio/*'
        });
        onFileSelect(file);
      }
    }
  };

  return (
    <div className="file-upload-container">
      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? 'active' : ''} ${disabled ? 'disabled' : ''} ${selectedFile ? 'has-file' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="dropzone-content">
          {selectedFile ? (
            <>
              <div className="file-icon success">✓</div>
              <h3>File Selected</h3>
              <p className="file-name">{selectedFile.name}</p>
              <p className="file-size">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <p className="hint">Drop another file to replace</p>
            </>
          ) : isDragActive ? (
            <>
              <div className="file-icon active">📁</div>
              <h3>Drop the audio file here</h3>
            </>
          ) : (
            <>
              <div className="file-icon">🎵</div>
              <h3>Drag & Drop Audio File</h3>
              <p className="hint">or click to browse</p>
              <p className="supported-formats">
                Supported: WAV, MP3, FLAC, OGG, M4A
              </p>
              {window.electronAPI && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBrowse();
                  }}
                  className="browse-btn"
                  disabled={disabled}
                >
                  Browse Files
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
