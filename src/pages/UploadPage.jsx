// src/pages/UploadPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, X, CheckCircle, Loader, AlertCircle } from 'lucide-react';
import { reportsAPI, complianceAPI } from '../services/api';
import '../components/upload/UploadZone.css';

const UploadPage = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);
  const [projectName, setProjectName] = useState('');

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
    if (files.length > 0 && files[0].type === 'application/pdf') {
      setSelectedFile(files[0]);
      setError(null);
    } else {
      setError('Please upload a PDF file');
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      if (files[0].type === 'application/pdf') {
        setSelectedFile(files[0]);
        setError(null);
      } else {
        setError('Please upload a PDF file');
      }
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setProjectName('');
    setError(null);
    setUploadProgress(0);
  };

  const handleUpload = async () => {
    if (!selectedFile || !projectName.trim()) {
      setError('Please provide a project name and select a file');
      return;
    }

    try {
      setUploading(true);
      setError(null);

      // Create FormData
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('project_name', projectName);
      formData.append('description', `Mining report for ${projectName}`);

      // Upload report
      const uploadResponse = await reportsAPI.upload(formData, (progressEvent) => {
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setUploadProgress(progress);
      });

      const reportId = uploadResponse.data.id || uploadResponse.data.report_id;

      // Trigger AI analysis
      await complianceAPI.analyzeReport(reportId, {
        parcVersion: '2023',
        forceReanalyze: false
      });

      // Navigate to project detail
      navigate(`/projects/${reportId}`);
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.response?.data?.message || 'Failed to upload report');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-zone-container">
      <div className="upload-header">
        <h1 className="upload-title">Upload Mining Report</h1>
        <p className="upload-subtitle">Upload your exploration report for PARC compliance analysis</p>
      </div>

      {error && (
        <div className="upload-error-banner">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <div className="upload-form-group">
        <label htmlFor="project-name" className="upload-form-label">
          Project Name
        </label>
        <input
          type="text"
          id="project-name"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          className="upload-form-input"
          placeholder="e.g., Kabale Gold Exploration 2025"
          disabled={uploading}
        />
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
              disabled={uploading}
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
            {!uploading && (
              <button onClick={handleRemoveFile} className="remove-button">
                <X size={20} />
              </button>
            )}
          </div>
        )}
      </div>

      {uploading && (
        <div className="upload-progress">
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: `${uploadProgress}%` }} />
          </div>
          <p className="progress-text">Uploading... {uploadProgress}%</p>
        </div>
      )}

      {selectedFile && !uploading && (
        <div className="upload-actions">
          <button className="btn-secondary" onClick={handleRemoveFile}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleUpload}>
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
          <li>You'll be redirected to see results when complete</li>
        </ul>
      </div>
    </div>
  );
};

export default UploadPage;