import React from 'react';
import { Bell } from 'lucide-react';
import './Header.css';

const Header = ({ activeView }) => {
  const getPageTitle = (view) => {
    const titles = {
      projects: 'Projects',
      upload: 'Upload Report',
      compliance: 'Compliance Analysis',
      analytics: 'Analytics',
      rules: 'PARC Rules',
      users: 'User Management',
      settings: 'Settings'
    };
    return titles[view] || 'Dashboard';
  };

  return (
    <header className="header">
      <div className="header-content">
        <h2 className="page-title">{getPageTitle(activeView)}</h2>
        
        <div className="header-actions">
          <button className="notification-btn">
            <Bell size={20} />
            <span className="notification-badge"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;