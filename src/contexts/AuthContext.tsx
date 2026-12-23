'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department?: string;
  permissions: Permission[];
}

export type Permission =
  | 'view_patients'
  | 'edit_patients'
  | 'delete_patients'
  | 'view_appointments'
  | 'edit_appointments'
  | 'delete_appointments'
  | 'view_labs'
  | 'edit_labs'
  | 'view_prescriptions'
  | 'create_prescriptions'
  | 'view_billing'
  | 'edit_billing'
  | 'manage_staff'
  | 'manage_roles'
  | 'view_analytics'
  | 'system_settings'
  | 'view_all_records';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  /** False until the saved session has been read. */
  ready: boolean;
  users: User[];
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: Permission) => boolean;
  hasRole: (role: UserRole) => boolean;
  getAllUsers: () => User[];
  getUserById: (id: string) => User | undefined;
  addUser: (user: Omit<User, 'id' | 'avatar' | 'permissions'> & { password: string }) => User;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Role permissions mapping
const rolePermissions: Record<UserRole, Permission[]> = {
  admin: [
    'view_patients', 'edit_patients', 'delete_patients',
    'view_appointments', 'edit_appointments', 'delete_appointments',
    'view_labs', 'edit_labs',
    'view_prescriptions', 'create_prescriptions',
    'view_billing', 'edit_billing',
    'manage_staff', 'manage_roles',
    'view_analytics', 'system_settings', 'view_all_records'
  ],
  doctor: [
    'view_patients', 'edit_patients',
    'view_appointments', 'edit_appointments',
    'view_labs', 'edit_labs',
    'view_prescriptions', 'create_prescriptions',
    'view_all_records'
  ],
  nurse: [
    'view_patients', 'edit_patients',
    'view_appointments', 'edit_appointments',
    'view_labs',
    'view_prescriptions'
  ],
  receptionist: [
    'view_patients',
    'view_appointments', 'edit_appointments',
    'view_billing'
  ],
  patient: [
    'view_appointments',
    'view_prescriptions'
  ]
};

// Mock users database
const mockUsers: User[] = [
  {
    id: 'admin1',
    name: 'System Administrator',
    email: 'admin@medipulse.ai',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    permissions: rolePermissions.admin
  },
  {
    id: 'doctor1',
    name: 'Dr. Sarah Reynolds',
    email: 'doctor@medipulse.ai',
    role: 'doctor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=doctor',
    department: 'General Medicine',
    permissions: rolePermissions.doctor
  },
  {
    id: 'nurse1',
    name: 'Emily Chen',
    email: 'nurse@medipulse.ai',
    role: 'nurse',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nurse',
    department: 'Emergency',
    permissions: rolePermissions.nurse
  },
  {
    id: 'reception1',
    name: 'Maria Garcia',
    email: 'reception@medipulse.ai',
    role: 'receptionist',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=reception',
    department: 'Front Desk',
    permissions: rolePermissions.receptionist
  },
  {
    id: 'patient1',
    name: 'John Smith',
    email: 'patient@medipulse.ai',
    role: 'patient',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=patient',
    permissions: rolePermissions.patient
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(() => {
    // Initialize users from localStorage or use mockUsers
    if (typeof window === 'undefined') return mockUsers;

    try {
      const savedUsers = localStorage.getItem('ehr_users');
      return savedUsers ? JSON.parse(savedUsers) : mockUsers;
    } catch {
      return mockUsers;
    }
  });

  const [ready, setReady] = useState(false);

  // Persist users to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ehr_users', JSON.stringify(users));
      } catch (error) {
        console.error('Failed to save users to localStorage:', error);
      }
    }
  }, [users]);

  useEffect(() => {
    // Check localStorage for persisted session
    const savedUser = localStorage.getItem('ehr_current_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Failed to parse saved user:', error);
        localStorage.removeItem('ehr_current_user');
      }
    }
    setReady(true);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login - in production, this would call an API
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (foundUser && password === 'password123') { // Mock password
      setUser(foundUser);
      localStorage.setItem('ehr_current_user', JSON.stringify(foundUser));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ehr_current_user');
  };

  const hasPermission = (permission: Permission): boolean => {
    if (!user) return false;
    return user.permissions.includes(permission) || user.role === 'admin';
  };

  const hasRole = (role: UserRole): boolean => {
    return user?.role === role;
  };

  const getAllUsers = (): User[] => {
    return users;
  };

  const getUserById = (id: string): User | undefined => {
    return users.find(u => u.id === id);
  };

  const addUser = (userData: Omit<User, 'id' | 'avatar' | 'permissions'> & { password: string }): User => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`,
      department: userData.department,
      permissions: rolePermissions[userData.role]
    };

    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  const updateUser = (id: string, updates: Partial<User>): void => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const updated = { ...u, ...updates };

        // Update permissions if role changed
        if (updates.role && updates.role !== u.role) {
          updated.permissions = rolePermissions[updates.role];
        }

        // Update current user if editing self
        if (user?.id === id) {
          setUser(updated);
          localStorage.setItem('ehr_current_user', JSON.stringify(updated));
        }

        return updated;
      }
      return u;
    }));
  };

  const deleteUser = (id: string): void => {
    setUsers(prev => prev.filter(u => u.id !== id));

    // If deleting current user, log them out
    if (user?.id === id) {
      logout();
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      ready,
      users,
      login,
      logout,
      hasPermission,
      hasRole,
      getAllUsers,
      getUserById,
      addUser,
      updateUser,
      deleteUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
