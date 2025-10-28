// src/services/mockAuthService.js
const MOCK_USERS = [
  {
    id: 1,
    email: '2300810607@std.kyu.ac.ug',
    name: 'Admin User',
    role: 'admin',
  },
  {
    id: 2,
    email: 'officer@mining.ug',
    name: 'Compliance Officer',
    role: 'compliance_officer',
  },
  {
    id: 3,
    email: 'manager@mining.ug',
    name: 'Project Manager',
    role: 'project_manager',
  },
  {
    id: 4,
    email: 'auditor@mining.ug',
    name: 'External Auditor',
    role: 'auditor',
  }
];

class MockAuthService {
  constructor() {
    this.TOKEN_KEY = 'access_token';
    this.USER_KEY = 'user';
  }

  async login(email, password) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
        
        if (user && password.length > 0) {
          this.setUser(user);
          this.setTokens('mock-token', 'mock-refresh-token');
          resolve({ success: true, user });
        } else {
          resolve({ 
            success: false, 
            error: 'Invalid email or password'
          });
        }
      }, 500);
    });
  }

  setTokens(accessToken, refreshToken) {
    localStorage.setItem(this.TOKEN_KEY, accessToken);
  }

  setUser(user) {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  getUser() {
    const userStr = localStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated() {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getUserRole() {
    const user = this.getUser();
    return user?.role || null;
  }

  hasRole(role) {
    return this.getUserRole() === role;
  }

  hasAnyRole(roles) {
    const userRole = this.getUserRole();
    return roles.includes(userRole);
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}

const mockAuthService = new MockAuthService();
export default mockAuthService;