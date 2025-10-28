// src/services/mockProjectsService.js
const MOCK_PROJECTS = [
  {
    id: 1,
    name: "Karamoja Gold Mine",
    location: "Moroto, Uganda",
    status: "active",
    compliance_score: 87,
    last_updated: "2025-10-15",
    reports_count: 5,
    type: "gold",
    phase: "exploration",
    company: "Uganda Mining Corp"
  },
  {
    id: 2,
    name: "Tororo Phosphate Project",
    location: "Tororo, Uganda",
    status: "review_needed",
    compliance_score: 65,
    last_updated: "2025-10-20",
    reports_count: 3,
    type: "phosphate",
    phase: "feasibility",
    company: "East Africa Minerals"
  },
  {
    id: 3,
    name: "Kilembe Copper Mine",
    location: "Kasese, Uganda",
    status: "analyzing",
    compliance_score: null,
    last_updated: "2025-10-27",
    reports_count: 1,
    type: "copper",
    phase: "development",
    company: "Uganda Copper Ltd"
  }
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

class MockProjectsService {
  async getAll() {
    await delay(800);
    return {
      data: {
        projects: MOCK_PROJECTS
      }
    };
  }

  async getStats() {
    await delay(500);
    return {
      data: {
        total_projects: MOCK_PROJECTS.length,
        avg_compliance_score: Math.round(
          MOCK_PROJECTS.reduce((acc, p) => acc + (p.compliance_score || 0), 0) / 
          MOCK_PROJECTS.filter(p => p.compliance_score).length
        ),
        analyzing: MOCK_PROJECTS.filter(p => p.status === 'analyzing').length,
        needs_review: MOCK_PROJECTS.filter(p => p.status === 'review_needed').length
      }
    };
  }

  async getById(id) {
    await delay(300);
    const project = MOCK_PROJECTS.find(p => p.id === id);
    if (!project) {
      throw new Error('Project not found');
    }
    return { data: project };
  }
}

const mockProjectsService = new MockProjectsService();
export default mockProjectsService;