// src/pages/ProjectsPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, FileText, TrendingUp, Clock, AlertCircle, Loader } from 'lucide-react';
import projectsService from '../services/mockProjectsService';
import StatCard from '../components/common/StatCard';
import ProjectCard from '../components/projects/ProjectCard';
import '../components/projects/ProjectsList.css';

const ProjectsPage = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projectsRes, statsRes] = await Promise.all([
        projectsService.getAll(),
        projectsService.getStats()
      ]);

      setProjects(projectsRes.data.projects || projectsRes.data || []);
      setStats(statsRes.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError(err.response?.data?.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleProjectSelect = (project) => {
    navigate(`/projects/${project.id}`);
  };

  const handleNewProject = () => {
    navigate('/upload');
  };

  const filteredProjects = projects.filter(project =>
    project.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading-container">
        <Loader size={48} className="spinner" />
        <p>Loading projects...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <AlertCircle size={48} color="#ef4444" />
        <h2>Error Loading Projects</h2>
        <p>{error}</p>
        <button onClick={fetchData} className="btn-primary">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="projects-list">
      <div className="projects-header">
        <div>
          <h1 className="projects-title">Mining Projects</h1>
          <p className="projects-subtitle">Manage exploration reports and compliance status</p>
        </div>
        <button className="btn-primary" onClick={handleNewProject}>
          <FileText size={16} />
          New Project
        </button>
      </div>

      {stats && (
        <div className="stats-grid">
          <StatCard 
            label="Total Projects" 
            value={stats.total_projects || 0} 
            icon={FileText} 
            color="indigo" 
          />
          <StatCard 
            label="Avg Compliance" 
            value={`${stats.avg_compliance_score || 0}%`} 
            icon={TrendingUp} 
            color="emerald" 
          />
          <StatCard 
            label="Analyzing" 
            value={stats.analyzing || 0} 
            icon={Clock} 
            color="blue" 
          />
          <StatCard 
            label="Needs Review" 
            value={stats.needs_review || 0} 
            icon={AlertCircle} 
            color="amber" 
          />
        </div>
      )}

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

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <FileText size={64} className="empty-state-icon" />
            <h3>No projects found</h3>
            <p>Start by uploading your first mining report</p>
            <button className="btn-primary" onClick={handleNewProject}>
              <FileText size={16} />
              Upload Report
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <ProjectCard 
                key={project.id}
                project={project}
                onClick={() => handleProjectSelect(project)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;