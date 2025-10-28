// src/pages/ComplianceDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Brain,
  FileText,
  Download,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Loader
} from 'lucide-react';
import { complianceAPI, reportsAPI } from "../services/api";
import "./ComplianceDetailPage.css";

const ComplianceDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const [complianceResult, setComplianceResult] = useState(null);
  const [reportDetails, setReportDetails] = useState(null);
  const [expandedRules, setExpandedRules] = useState(new Set());
  const [selectedVersion, setSelectedVersion] = useState('2023');
  const [availableVersions, setAvailableVersions] = useState([]);

  useEffect(() => {
    fetchComplianceData();
    fetchAvailableVersions();
  }, [id]);

  const fetchComplianceData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch compliance results
      const resultsResponse = await complianceAPI.getResults({ report_id: id });
      
      if (resultsResponse.data.results && resultsResponse.data.results.length > 0) {
        setComplianceResult(resultsResponse.data.results[0]);
      }

      // Fetch report details
      const reportResponse = await reportsAPI.getReport(id);
      setReportDetails(reportResponse.data);

    } catch (err) {
      console.error('Error fetching compliance data:', err);
      setError(err.response?.data?.error || 'Failed to load compliance data');
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableVersions = async () => {
    try {
      const response = await complianceAPI.getStandards();
      setAvailableVersions(response.data.standards || []);
    } catch (err) {
      console.error('Error fetching standards:', err);
    }
  };

  const handleRunAnalysis = async () => {
    try {
      setAnalyzing(true);
      setError(null);

      await complianceAPI.checkCompliance(id, {
        parc_version: selectedVersion,
        force_reanalyze: true
      });

      // Refresh data after analysis
      await fetchComplianceData();
      
    } catch (err) {
      console.error('Error running analysis:', err);
      setError(err.response?.data?.error || 'Failed to run compliance analysis');
    } finally {
      setAnalyzing(false);
    }
  };

  const toggleRuleExpansion = (ruleId) => {
    const newExpanded = new Set(expandedRules);
    if (newExpanded.has(ruleId)) {
      newExpanded.delete(ruleId);
    } else {
      newExpanded.add(ruleId);
    }
    setExpandedRules(newExpanded);
  };

  const getComplianceStatusColor = (status) => {
    switch (status) {
      case 'compliant':
        return 'status-compliant';
      case 'non_compliant':
        return 'status-non-compliant';
      case 'warning':
        return 'status-warning';
      case 'not_applicable':
        return 'status-na';
      default:
        return 'status-unknown';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'confidence-high';
    if (confidence >= 0.6) return 'confidence-medium';
    return 'confidence-low';
  };

  const renderComplianceScore = () => {
    if (!complianceResult?.summary) return null;

    const { compliant, non_compliant, warnings, not_applicable } = complianceResult.summary;
    const total = compliant + non_compliant + warnings;
    const percentage = total > 0 ? Math.round((compliant / total) * 100) : 0;

    return (
      <div className="compliance-score-card">
        <div className="score-circle">
          <svg viewBox="0 0 120 120" className="score-svg">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#10b981"
              strokeWidth="8"
              strokeDasharray={`${percentage * 3.39} 339`}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="score-text">
            <span className="score-number">{percentage}%</span>
            <span className="score-label">Compliant</span>
          </div>
        </div>

        <div className="score-details">
          <div className="score-item">
            <CheckCircle size={20} className="text-green" />
            <span className="score-count">{compliant}</span>
            <span className="score-label">Compliant</span>
          </div>
          <div className="score-item">
            <XCircle size={20} className="text-red" />
            <span className="score-count">{non_compliant}</span>
            <span className="score-label">Non-Compliant</span>
          </div>
          <div className="score-item">
            <AlertTriangle size={20} className="text-yellow" />
            <span className="score-count">{warnings}</span>
            <span className="score-label">Warnings</span>
          </div>
          <div className="score-item">
            <span className="score-count text-gray">{not_applicable}</span>
            <span className="score-label">N/A</span>
          </div>
        </div>
      </div>
    );
  };

  const renderRuleCard = (rule) => {
    const isExpanded = expandedRules.has(rule.rule_id);
    const statusClass = getComplianceStatusColor(rule.status);
    const confidenceClass = getConfidenceColor(rule.ai_confidence);

    return (
      <div key={rule.rule_id} className={`rule-card ${statusClass}`}>
        <div 
          className="rule-header"
          onClick={() => toggleRuleExpansion(rule.rule_id)}
        >
          <div className="rule-info">
            <div className="rule-id-section">
              <span className="rule-id">{rule.rule_id}</span>
              <span className={`rule-status ${statusClass}`}>
                {rule.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>
            <h3 className="rule-title">{rule.rule_name}</h3>
            <p className="rule-description">{rule.description}</p>
          </div>

          <div className="rule-meta">
            <div className={`confidence-badge ${confidenceClass}`}>
              <Brain size={14} />
              <span>{Math.round(rule.ai_confidence * 100)}%</span>
            </div>
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>

        {isExpanded && (
          <div className="rule-details">
            <div className="detail-section">
              <h4>AI Analysis</h4>
              <p className="ai-reasoning">{rule.ai_reasoning}</p>
            </div>

            {rule.evidence && rule.evidence.length > 0 && (
              <div className="detail-section">
                <h4>Evidence Found</h4>
                <ul className="evidence-list">
                  {rule.evidence.map((item, index) => (
                    <li key={index} className="evidence-item">
                      <FileText size={16} />
                      <div>
                        <p className="evidence-text">{item.text}</p>
                        {item.page && (
                          <span className="evidence-location">Page {item.page}</span>
                        )}
                        {item.confidence && (
                          <span className="evidence-confidence">
                            Confidence: {Math.round(item.confidence * 100)}%
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {rule.recommendations && rule.recommendations.length > 0 && (
              <div className="detail-section">
                <h4>Recommendations</h4>
                <ul className="recommendations-list">
                  {rule.recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}

            {rule.category && (
              <div className="detail-section">
                <div className="rule-metadata">
                  <span className="metadata-label">Category:</span>
                  <span className="metadata-value">{rule.category}</span>
                </div>
                {rule.severity && (
                  <div className="rule-metadata">
                    <span className="metadata-label">Severity:</span>
                    <span className={`metadata-value severity-${rule.severity.toLowerCase()}`}>
                      {rule.severity}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Loader className="spinner" size={48} />
        <p>Loading compliance analysis...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <XCircle size={48} className="error-icon" />
        <h2>Error Loading Compliance Data</h2>
        <p>{error}</p>
        <button onClick={() => navigate(-1)} className="btn-secondary">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="compliance-detail-page">
      {/* Header */}
      <div className="page-header">
        <button onClick={() => navigate(-1)} className="back-button">
          <ArrowLeft size={20} />
          Back
        </button>
        <div className="header-content">
          <h1>Compliance Analysis</h1>
          {reportDetails && (
            <p className="report-name">{reportDetails.filename}</p>
          )}
        </div>
        <div className="header-actions">
          <select 
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value)}
            className="version-select"
          >
            {availableVersions.map(version => (
              <option key={version} value={version}>
                PARC {version}
              </option>
            ))}
          </select>
          <button 
            onClick={handleRunAnalysis}
            disabled={analyzing}
            className="btn-primary"
          >
            {analyzing ? (
              <>
                <Loader className="spinner" size={16} />
                Analyzing...
              </>
            ) : (
              <>
                <RefreshCw size={16} />
                Re-analyze
              </>
            )}
          </button>
        </div>
      </div>

      {/* Compliance Score Overview */}
      {complianceResult && renderComplianceScore()}

      {/* AI Analysis Summary */}
      {complianceResult?.ai_summary && (
        <div className="ai-summary-card">
          <div className="ai-summary-header">
            <Brain size={24} />
            <h2>AI Analysis Summary</h2>
          </div>
          <p>{complianceResult.ai_summary}</p>
        </div>
      )}

      {/* Rules Analysis */}
      {complianceResult?.rules && (
        <div className="rules-section">
          <div className="section-header">
            <h2>Detailed Rules Analysis</h2>
            <span className="rules-count">
              {complianceResult.rules.length} rules checked
            </span>
          </div>

          <div className="rules-list">
            {complianceResult.rules.map(rule => renderRuleCard(rule))}
          </div>
        </div>
      )}

      {/* No Results State */}
      {!complianceResult && (
        <div className="no-results-container">
          <Brain size={64} className="no-results-icon" />
          <h2>No Analysis Available</h2>
          <p>This report hasn't been analyzed yet. Click "Re-analyze" to start AI-powered compliance checking.</p>
          <button 
            onClick={handleRunAnalysis}
            disabled={analyzing}
            className="btn-primary"
          >
            {analyzing ? (
              <>
                <Loader className="spinner" size={16} />
                Analyzing...
              </>
            ) : (
              <>
                <Brain size={16} />
                Start Analysis
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default ComplianceDetailPage;