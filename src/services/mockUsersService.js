// src/services/mockUsersService.js
const MOCK_USERS = [
  {
    id: 1,
    name: 'Admin User',
    email: '2300810607@std.kyu.ac.ug',
    role: 'admin',
    is_active: true,
    created_at: '2025-01-15',
    last_login: '2025-10-28'
  },
  {
    id: 2,
    name: 'John Doe',
    email: 'officer@mining.ug',
    role: 'compliance_officer',
    is_active: true,
    created_at: '2025-03-20',
    last_login: '2025-10-27'
  },
  {
    id: 3,
    name: 'Jane Smith',
    email: 'manager@mining.ug',
    role: 'project_manager',
    is_active: true,
    created_at: '2025-05-10',
    last_login: '2025-10-25'
  },
  {
    id: 4,
    name: 'Robert Wilson',
    email: 'auditor@mining.ug',
    role: 'auditor',
    is_active: true,
    created_at: '2025-07-01',
    last_login: '2025-10-26'
  }
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

class MockUsersService {
  async getUsers() {
    await delay(800);
    return {
      data: {
        users: MOCK_USERS
      }
    };
  }

  async updateUserRole(userId, newRole) {
    await delay(300);
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) {
      user.role = newRole;
    }
    return { data: user };
  }

  async deleteUser(userId) {
    await delay(300);
    const index = MOCK_USERS.findIndex(u => u.id === userId);
    if (index !== -1) {
      MOCK_USERS.splice(index, 1);
    }
    return { success: true };
  }
}

const mockUsersService = new MockUsersService();
export default mockUsersService;