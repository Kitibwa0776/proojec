import React from 'react';
import { ChevronRight } from 'lucide-react';
import './ProjectCard.css';

const ProjectCard = ({ project, onClick }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'status-completed';
      case 'analyzing': return 'status-analyzing';
      case 'failed': return 'status-failed';
      case 'pending': return 'status-pending';
      default: return 'status-pending';
    }
  };

  return (
    <div className="project-card" onClick={onClick}>
      <div className="project-card-content">
        <div className="project-info">
          <div className="project-header">
            <h3 className="project-name">{project.name}</h3>
            <span className={`status-badge ${getStatusColor(project.status)}`}>
              {project.status}
            </span>
          </div>
          <div className="project-meta">
            <span>{project.reports} report{project.reports !== 1 ? 's' : ''}</span>
            <span>Updated {project.date}</span>
            {project.score && (
              <span className="project-score">
                Compliance: {project.score}%
              </span>
            )}
          </div>
        </div>
        <ChevronRight className="chevron-icon" size={20} />
      </div>
    </div>
  );
};

export default ProjectCard;