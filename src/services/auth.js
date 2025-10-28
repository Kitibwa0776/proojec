// src/services/auth.js
import { authAPI } from './api';

class AuthService {
  constructor() {
    this.TOKEN_KEY = 'access_token';
    this.REFRESH_TOKEN_KEY = 'refresh_token';
    this.USER_KEY = 'user';
  }

  // ============================================
  // Authentication Methods
  // ============================================
  
  async login(email, password) {
    try {
      const response = await authAPI.login({ email, password });
      const { access_token, refresh_token, user } = response.data;

      this.setTokens(access_token, refresh_token);
      this.setUser(user);

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed',
      };
    }
  }

  async register(userData) {
    try {
      const response = await authAPI.register(userData);
      const { access_token, refresh_token, user } = response.data;

      this.setTokens(access_token, refresh_token);
      this.setUser(user);

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Registration failed',
      };
    }
  }

  async logout() {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearAuth();
    }
  }

  async refreshToken() {
    try {
      const refreshToken = this.getRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await authAPI.refreshToken(refreshToken);
      const { access_token } = response.data;

      this.setAccessToken(access_token);
      return access_token;
    } catch (error) {
      this.clearAuth();
      throw error;
    }
  }

  // ============================================
  // Profile Methods
  // ============================================

  async getProfile() {
    try {
      const response = await authAPI.getProfile();
      const user = response.data;
      this.setUser(user);
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to fetch profile',
      };
    }
  }

  async updateProfile(profileData) {
    try {
      const response = await authAPI.updateProfile(profileData);
      const user = response.data;
      this.setUser(user);
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to update profile',
      };
    }
  }

  async changePassword(currentPassword, newPassword) {
    try {
      await authAPI.changePassword({
        current_password: currentPassword,
        new_password: newPassword,
      });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to change password',
      };
    }
  }

  // ============================================
  // Token Management
  // ============================================

  setTokens(accessToken, refreshToken) {
    localStorage.setItem(this.TOKEN_KEY, accessToken);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
  }

  setAccessToken(accessToken) {
    localStorage.setItem(this.TOKEN_KEY, accessToken);
  }

  getAccessToken() {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getRefreshToken() {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  // ============================================
  // User Management
  // ============================================

  setUser(user) {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  getUser() {
    const userStr = localStorage.getItem(this.USER_KEY);
    if (!userStr) return null;

    try {
      return JSON.parse(userStr);
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  }

  getUserRole() {
    const user = this.getUser();
    return user?.role || null;
  }

  // ============================================
  // Authorization Checks
  // ============================================

  isAuthenticated() {
    return !!this.getAccessToken();
  }

  hasRole(role) {
    const userRole = this.getUserRole();
    return userRole === role;
  }

  hasAnyRole(roles) {
    const userRole = this.getUserRole();
    return roles.includes(userRole);
  }

  canAccessRoute(requiredRoles) {
    if (!requiredRoles || requiredRoles.length === 0) {
      return this.isAuthenticated();
    }
    return this.hasAnyRole(requiredRoles);
  }

  // Role hierarchy check
  isAdmin() {
    return this.hasRole('admin');
  }

  isComplianceOfficer() {
    return this.hasRole('compliance_officer');
  }

  isProjectManager() {
    return this.hasRole('project_manager');
  }

  isAuditor() {
    return this.hasRole('auditor');
  }

  isViewer() {
    return this.hasRole('viewer');
  }

  // ============================================
  // Cleanup
  // ============================================

  clearAuth() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}

// Export singleton instance
const authService = new AuthService();
export default authService;