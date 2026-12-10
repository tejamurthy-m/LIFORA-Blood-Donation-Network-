import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService, getStoredUsers } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('lifora_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If not in storage, check service
    if (!user) {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
    }
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { user } = await authService.login(email, password);
      setUser(user);
      return user;
    } finally {
      setLoading(false);
    }
  };

  const register = async (registrationData) => {
    setLoading(true);
    try {
      const { user } = await authService.register(registrationData);
      setUser(user);
      return user;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates) => {
    const updated = await authService.updateProfile(updates);
    setUser(updated);
    return updated;
  };

  const changePassword = async (oldPassword, newPassword) => {
    if (!user) throw new Error('Not authenticated.');
    if (newPassword.length < 6) throw new Error('New password must be at least 6 characters.');
    // Simulated credential update
    const users = getStoredUsers();
    const updatedUsers = users.map((u) => (u.id === user.id ? { ...u, password: newPassword } : u));
    localStorage.setItem('lifora_users', JSON.stringify(updatedUsers));
    return { success: true };
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const DEMO_CREDENTIALS = {
    donor: ['donor@lifora.org', 'donor123'],
    recipient: ['recipient@lifora.org', 'recipient123'],
    hospital: ['hospital@lifora.org', 'hospital123'],
    hospital_admin: ['hospital@lifora.org', 'hospital123'],
    request_manager: ['requests@lilavati.org', 'hospital123'],
    donor_coordinator: ['coordinator@lilavati.org', 'hospital123'],
    medical_staff: ['medical@lilavati.org', 'hospital123'],
    admin: ['admin@lifora.org', 'admin123'],
    super_admin: ['admin@lifora.org', 'admin123'],
  };

  // Quick switcher for demo evaluators to switch roles instantaneously (refreshes real JWT in background)
  const switchDemoRole = async (targetRole) => {
    const users = getStoredUsers();
    let targetUser = users.find((u) => u.role === targetRole);
    if (!targetUser) {
      targetUser = users.find((u) => u.staffRole === targetRole);
    }

    if (targetUser) {
      localStorage.setItem('lifora_current_user', JSON.stringify(targetUser));
      setUser(targetUser);
    }

    const creds = DEMO_CREDENTIALS[targetRole];
    if (creds) {
      // Authenticate in background so UI switches in 0ms while real JWT is stored for mutations
      authService.login(creds[0], creds[1]).then(({ user: loggedInUser }) => {
        if (loggedInUser) setUser(loggedInUser);
      }).catch(() => {});
      return targetUser || { role: targetRole, name: targetRole };
    }

    if (targetUser) {
      const demoToken = `jwt_demo_${targetUser.role || 'user'}_${targetUser.id}`;
      localStorage.setItem('lifora_auth_token', demoToken);
      localStorage.setItem('lifora_token', demoToken);
      return targetUser;
    }
    return null;
  };

  // Quick staff role switcher within Hospital Portal (instant UI switch + background JWT refresh)
  const switchStaffRole = async (staffRole) => {
    if (!user || user.role !== 'hospital') return null;

    const users = getStoredUsers();
    const matchingStaffUser = users.find((u) => u.role === 'hospital' && u.staffRole === staffRole);
    const immediateUser = matchingStaffUser || { ...user, staffRole };
    localStorage.setItem('lifora_current_user', JSON.stringify(immediateUser));
    setUser(immediateUser);

    const creds = DEMO_CREDENTIALS[staffRole];
    if (creds) {
      authService.login(creds[0], creds[1]).then(({ user: loggedInUser }) => {
        if (loggedInUser) setUser(loggedInUser);
      }).catch(() => {});
      return immediateUser;
    }

    const demoToken = `jwt_demo_hospital_${staffRole}`;
    localStorage.setItem('lifora_auth_token', demoToken);
    localStorage.setItem('lifora_token', demoToken);
    return immediateUser;
  };

  const value = {
    user,
    role: user?.role || 'guest',
    staffRole: user?.staffRole || 'hospital_admin',
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    switchDemoRole,
    switchStaffRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
