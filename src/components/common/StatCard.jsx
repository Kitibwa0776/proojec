import React from 'react';
import './StatCard.css';

const StatCard = ({ label, value, icon: Icon, color = 'indigo' }) => {
  return (
    <div className="stat-card">
      <div className="stat-content">
        <div className="stat-text">
          <p className="stat-label">{label}</p>
          <p className="stat-value">{value}</p>
        </div>
        <Icon className={`stat-icon stat-icon-${color}`} size={40} />
      </div>
    </div>
  );
};

export default StatCard;