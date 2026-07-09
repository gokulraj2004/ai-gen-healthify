import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import type { User, LoginRequest, RegisterRequest } from '../types/auth';
import { authApi } from '../api/auth';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  getAccessToken: () => string | null;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const accessTokenRef = useRef<string | null>(null);

  const getAccessToken = useCallback(() => {
    return accessTokenRef.current;
  }, []);

  const refreshUser = useCallback(async () => {
    if (!accessTokenRef.current) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const userData = await authApi.getMe();
      setUser(userData);
    } catch {
      accessTokenRef.current = null;
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // On mount, try to refresh the token via httpOnly cookie
    const initAuth = async () => {
      try {
        const tokenResponse = await authApi.refreshToken();
        accessTokenRef.current = tokenResponse.access_token;
        await refreshUser();
      } catch {
        accessTokenRef.current = null;
        setUser(null);
        setIsLoading(false);
      }
    };
    initAuth();
  }, [refreshUser]);

  const login = async (data: LoginRequest) => {
    const tokenResponse = await authApi.login(data);
    // Access token stored in memory only (not localStorage)
    accessTokenRef.current = tokenResponse.access_token;
    // Refresh token is set as httpOnly cookie by the backend
    await refreshUser();
  };

  const register = async (data: RegisterRequest) => {
    await authApi.register(data);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore logout errors - token may already be invalid
    }
    accessTokenRef.current = null;
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        refreshUser,
        getAccessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};