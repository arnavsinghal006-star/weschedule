import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';
import { authenticateUser } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'student' | 'teacher') => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('vschedule_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        console.log('Found stored user:', parsedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('vschedule_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string, role: 'student' | 'teacher'): Promise<boolean> => {
    try {
      console.log('AuthContext: Attempting authentication with:', { email, password, role });
      const authenticatedUser = authenticateUser(email, password, role);
      
      console.log('AuthContext: Authentication result:', authenticatedUser);
      
      if (authenticatedUser) {
        console.log('AuthContext: Setting user and storing in localStorage');
        setUser(authenticatedUser);
        localStorage.setItem('vschedule_user', JSON.stringify(authenticatedUser));
        return true;
      }
      
      console.log('AuthContext: Authentication failed - no user returned');
      return false;
    } catch (error) {
      console.error('AuthContext: Login error:', error);
      return false;
    }
  };

  const logout = () => {
    console.log('AuthContext: Logging out user');
    setUser(null);
    localStorage.removeItem('vschedule_user');
  };

  const value = {
    user,
    login,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
