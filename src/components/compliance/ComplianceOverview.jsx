import React from 'react';
import { ChevronRight } from 'lucide-react';
import ComplianceDetailList from './ComplianceDetailList';
import './ComplianceOverview.css';

const ComplianceOverview = ({ project, onBack }) => {
  const complianceData = {
    overall: 94,
    totalRules: 97,
    passed: 92,
    failed: 5,
    categories: [
      { name: 'Geological Information', score: 98, rules: 24, passed: 23, failed: 1 },
      { name: 'Resource Estimation', score: 92, rules: 18, passed: 17, failed: 1 },
      { name: 'Environmental Compliance', score: 88, rules: 15, passed: 13, failed: 2 },
      { name: 'Financial Reporting', score: 96, rules: 22, passed: 21, failed: 1 },
      { name: 'Community Engagement', score: 100, rules: 18, passed: 18, failed: 0 }
    ]
  };

  return (
    <div className="compliance-overview">
      <div className="breadcrumb">
        <button onClick={onBack} className="breadcrumb-link">Projects</button>
        <ChevronRight size={16} />
        <span className="breadcrumb-current">{project.name}</span>
      </div>

      <div className="compliance-hero">
        <div className="hero-content">
          <div>
            <h1 className="hero-title">{project.name}</h1>
            <p className="hero-subtitle">PARC 2023 Compliance Analysis</p>
          </div>
          <div className="hero-score">
            <div className="score-value">{complianceData.overall}%</div>
            <p className="score-label">Overall Score</p>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat-card">
            <p className="hero-stat-label">Total Rules</p>
            <p className="hero-stat-value">{complianceData.totalRules}</p>
          </div>
          <div className="hero-stat-card">
            <p className="hero-stat-label">Passed</p>
            <p className="hero-stat-value">{complianceData.passed}</p>
          </div>
          <div className="hero-stat-card">
            <p className="hero-stat-label">Failed</p>
            <p className="hero-stat-value">{complianceData.failed}</p>
          </div>
        </div>
      </div>

      <div className="categories-grid">
        {complianceData.categories.map((category, idx) => (
          <div key={idx} className="category-card">
            <div className="category-header">
              <h3 className="category-name">{category.name}</h3>
              <span className={`category-score score-${category.score >= 90 ? 'high' : category.score >= 70 ? 'medium' : 'low'}`}>
                {category.score}%
              </span>
            </div>
            <div className="progress-bar">
              <div 
                className={`progress-fill progress-${category.score >= 90 ? 'high' : category.score >= 70 ? 'medium' : 'low'}`}
                style={{ width: `${category.score}%` }}
              />
            </div>
            <div className="category-stats">
              <span>{category.passed} passed</span>
              <span>{category.failed} failed</span>
              <span>{category.rules} total rules</span>
            </div>
          </div>
        ))}
      </div>

      <ComplianceDetailList />
    </div>
  );
};

export default ComplianceOverview;