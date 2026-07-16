import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, AuthCredentials, AuthResponse } from '@types/index';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: AuthCredentials) => Promise<void>;
  logout: () => void;
  signup: (userData: Partial<User> & AuthCredentials) => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (credentials: AuthCredentials) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      const mockResponse: AuthResponse = {
        user: {
          id: '1',
          email: credentials.email,
          firstName: 'John',
          lastName: 'Doe',
          role: 'student',
          createdAt: new Date(),
        },
        token: 'mock-token',
      };
      setUser(mockResponse.user);
      localStorage.setItem('authToken', mockResponse.token);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(
    async (userData: Partial<User> & AuthCredentials) => {
      setIsLoading(true);
      try {
        // TODO: Replace with actual API call
        const mockUser: User = {
          id: '1',
          email: userData.email,
          firstName: userData.firstName || 'User',
          lastName: userData.lastName || '',
          role: 'student',
          createdAt: new Date(),
        };
        setUser(mockUser);
        localStorage.setItem('authToken', 'mock-token');
      } catch (error) {
        console.error('Signup failed:', error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('authToken');
  }, []);

  const updateUser = useCallback((userData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  }, [user]);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    signup,
    updateUser,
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