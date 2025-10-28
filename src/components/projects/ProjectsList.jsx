import React, { useState } from 'react';
import { Search, Filter, FileText, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import StatCard from '../common/StatCard';
import ProjectCard from './ProjectCard';
import './ProjectsList.css';

const ProjectsList = ({ onProjectSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const projects = [
    { 
      id: 1, 
      name: 'Kabale Gold Exploration', 
      status: 'completed', 
      score: 94, 
      date: '2025-10-20', 
      reports: 3 
    },
    { 
      id: 2, 
      name: 'Kasese Copper Mining', 
      status: 'analyzing', 
      score: null, 
      date: '2025-10-25', 
      reports: 1 
    },
    { 
      id: 3, 
      name: 'Moroto Rare Earth Survey', 
      status: 'failed', 
      score: 67, 
      date: '2025-10-18', 
      reports: 2 
    },
    { 
      id: 4, 
      name: 'Hoima Limestone Assessment', 
      status: 'pending', 
      score: null, 
      date: '2025-10-26', 
      reports: 0 
    }
  ];

  return (
    <div className="projects-list">
      <div className="projects-header">
        <div>
          <h1 className="projects-title">Mining Projects</h1>
          <p className="projects-subtitle">Manage exploration reports and compliance status</p>
        </div>
        <button className="btn-primary">
          <FileText size={16} />
          New Project
        </button>
      </div>

      <div className="stats-grid">
        <StatCard 
          label="Total Projects" 
          value={projects.length} 
          icon={FileText} 
          color="indigo" 
        />
        <StatCard 
          label="Avg Compliance" 
          value="89%" 
          icon={TrendingUp} 
          color="emerald" 
        />
        <StatCard 
          label="Analyzing" 
          value="1" 
          icon={Clock} 
          color="blue" 
        />
        <StatCard 
          label="Needs Review" 
          value="2" 
          icon={AlertCircle} 
          color="amber" 
        />
      </div>

      <div className="projects-container">
        <div className="search-bar">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input 
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <button className="filter-btn">
            <Filter size={16} />
            Filter
          </button>
        </div>

        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard 
              key={project.id}
              project={project}
              onClick={() => onProjectSelect(project)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsList;