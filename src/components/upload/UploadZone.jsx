import React, { useState } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import './UploadZone.css';

const UploadZone = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  return (
    <div className="upload-zone-container">
      <div className="upload-header">
        <h1 className="upload-title">Upload Mining Report</h1>
        <p className="upload-subtitle">Upload your exploration report for PARC compliance analysis</p>
      </div>

      <div 
        className={`upload-dropzone ${isDragging ? 'dragging' : ''} ${selectedFile ? 'has-file' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {!selectedFile ? (
          <>
            <Upload className="upload-icon" size={64} />
            <h3 className="dropzone-title">Drop your PDF file here</h3>
            <p className="dropzone-subtitle">or click to browse</p>
            <input 
              type="file" 
              id="file-input"
              accept=".pdf"
              onChange={handleFileSelect}
              className="file-input-hidden"
            />
            <label htmlFor="file-input" className="upload-button">
              Select File
            </label>
            <p className="file-requirements">Maximum file size: 50MB • PDF only</p>
          </>
        ) : (
          <div className="file-preview">
            <FileText className="file-icon" size={48} />
            <div className="file-info">
              <h4 className="file-name">{selectedFile.name}</h4>
              <p className="file-size">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button onClick={handleRemoveFile} className="remove-button">
              <X size={20} />
            </button>
          </div>
        )}
      </div>

      {selectedFile && (
        <div className="upload-actions">
          <button className="btn-secondary" onClick={handleRemoveFile}>
            Cancel
          </button>
          <button className="btn-primary">
            <CheckCircle size={16} />
            Start Analysis
          </button>
        </div>
      )}

      <div className="upload-info">
        <h3 className="info-title">What happens next?</h3>
        <ul className="info-list">
          <li>Your PDF will be analyzed using Gemini AI</li>
          <li>We'll check compliance against all 97 PARC 2023 rules</li>
          <li>Analysis typically takes 2-5 minutes</li>
          <li>You'll receive an email notification when complete</li>
        </ul>
      </div>
    </div>
  );
};

export default UploadZone;