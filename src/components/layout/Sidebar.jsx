// src/components/layout/Sidebar.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  FileText, 
  Upload, 
  BarChart3, 
  Users, 
  Settings, 
  Shield, 
  LogOut 
} from 'lucide-react';
import authService from '../../services/auth';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = authService.getUser();
  const userRole = authService.getUserRole();

  const navigation = [
    { 
      id: 'projects', 
      label: 'Projects', 
      icon: FileText,
      path: '/projects',
      roles: ['admin', 'compliance_officer', 'project_manager', 'auditor', 'viewer'] 
    },
    { 
      id: 'upload', 
      label: 'Upload Report', 
      icon: Upload,
      path: '/upload',
      roles: ['admin', 'compliance_officer', 'project_manager'] 
    },
    { 
      id: 'analytics', 
      label: 'Analytics', 
      icon: BarChart3,
      path: '/analytics',
      roles: ['admin', 'compliance_officer', 'auditor'] 
    },
    { 
      id: 'rules', 
      label: 'PARC Rules', 
      icon: Shield,
      path: '/rules',
      roles: ['admin', 'compliance_officer'] 
    },
    { 
      id: 'users', 
      label: 'Users', 
      icon: Users,
      path: '/admin',
      roles: ['admin'] 
    },
    { 
      id: 'settings', 
      label: 'Settings', 
      icon: Settings,
      path: '/settings',
      roles: ['admin', 'compliance_officer', 'project_manager'] 
    }
  ];

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">
            <Shield size={24} />
          </div>
          <div className="logo-text">
            <h1>Aletheia AI</h1>
            <p>Mining Compliance</p>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navigation
          .filter(item => item.roles.includes(userRole))
          .map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">
            {user?.full_name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="user-info">
            <p className="user-name">{user?.full_name || 'User'}</p>
            <p className="user-email">{user?.email || ''}</p>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;