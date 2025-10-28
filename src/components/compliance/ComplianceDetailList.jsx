import React from 'react';
import { CheckCircle2, XCircle, AlertCircle, Clock } from 'lucide-react';
import './ComplianceDetailList.css';

const ComplianceDetailList = () => {
  const checks = [
    { 
      rule: 'PARC 4.2.1', 
      title: 'Geological Survey Methodology', 
      status: 'pass', 
      confidence: 0.95, 
      evidence: 'Survey methodology clearly documented in Section 3.2 with ISO 19115 compliance mentioned.' 
    },
    { 
      rule: 'PARC 5.1.3', 
      title: 'Resource Classification Standards', 
      status: 'pass', 
      confidence: 0.89, 
      evidence: 'Resources classified according to CRIRSCO standards as stated on page 47.' 
    },
    { 
      rule: 'PARC 6.3.2', 
      title: 'Environmental Impact Assessment', 
      status: 'fail', 
      confidence: 0.82, 
      evidence: 'Environmental impact statement incomplete. Missing biodiversity baseline data required by PARC 6.3.2.' 
    },
    { 
      rule: 'PARC 7.4.1', 
      title: 'Financial Assumptions Documentation', 
      status: 'pass', 
      confidence: 0.91, 
      evidence: 'All cost assumptions documented with supporting calculations in Appendix B.' 
    },
    { 
      rule: 'PARC 8.2.5', 
      title: 'Community Consultation Records', 
      status: 'warning', 
      confidence: 0.76, 
      evidence: 'Community meetings documented but attendance records appear incomplete.' 
    },
    { 
      rule: 'PARC 3.1.4', 
      title: 'Mineral Resource Statement', 
      status: 'pass', 
      confidence: 0.93, 
      evidence: 'Mineral resources reported in compliance with Table 1 format requirements.' 
    },
    { 
      rule: 'PARC 9.2.1', 
      title: 'Competent Person Declaration', 
      status: 'pass', 
      confidence: 0.88, 
      evidence: 'Competent person credentials verified and declaration signed on page 3.' 
    },
    { 
      rule: 'PARC 4.5.2', 
      title: 'Drilling Data Quality', 
      status: 'fail', 
      confidence: 0.79, 
      evidence: 'QA/QC procedures for drilling mentioned but specific control sample results not provided.' 
    }
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pass': 
        return <CheckCircle2 className="status-icon status-pass" size={20} />;
      case 'fail': 
        return <XCircle className="status-icon status-fail" size={20} />;
      case 'warning': 
        return <AlertCircle className="status-icon status-warning" size={20} />;
      default: 
        return <Clock className="status-icon status-pending" size={20} />;
    }
  };

  return (
    <div className="compliance-detail-container">
      <div className="detail-header">
        <h2 className="detail-title">Detailed Compliance Checks</h2>
        <p className="detail-subtitle">AI-analyzed rules with evidence and confidence scores</p>
      </div>
      
      <div className="checks-list">
        {checks.map((check, idx) => (
          <div key={idx} className="check-item">
            <div className="check-content">
              <div className="check-icon-wrapper">
                {getStatusIcon(check.status)}
              </div>
              
              <div className="check-details">
                <div className="check-header-row">
                  <span className="check-rule-id">{check.rule}</span>
                  <h3 className="check-title">{check.title}</h3>
                </div>
                
                <p className="check-evidence">"{check.evidence}"</p>
                
                <div className="check-footer">
                  <div className="confidence-meter">
                    <span className="confidence-label">AI Confidence:</span>
                    <div className="confidence-bar-container">
                      <div className="confidence-bar-bg">
                        <div 
                          className="confidence-bar-fill"
                          style={{ width: `${check.confidence * 100}%` }}
                        />
                      </div>
                      <span className="confidence-value">{Math.round(check.confidence * 100)}%</span>
                    </div>
                  </div>
                  
                  {check.confidence < 0.85 && (
                    <span className="review-badge">
                      Human Review Recommended
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComplianceDetailList;