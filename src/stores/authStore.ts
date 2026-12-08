
import { create } from 'zustand';

import authService from '../features/auth/services/authService';
import type {
  AuthUser,
  LoginCredentials,
} from '../features/auth/types/auth.types';

import { setAuthToken } from '../lib/api/client';

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;

  login: (credentials: LoginCredentials) => Promise<void>;
  initializeAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,

  login: async (credentials) => {
    set({ isLoading: true });

    try {
      const response = await authService.login(credentials);

      setAuthToken(response.accessToken);

      set({
        user: response.user,
        accessToken: response.accessToken,
        isAuthenticated: true,
        isInitialized: true,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  initializeAuth: async () => {
    set({ isLoading: true });

    try {
      const response = await authService.refreshSession();

      setAuthToken(response.accessToken);

      set({
        user: response.user,
        accessToken: response.accessToken,
        isAuthenticated: true,
      });
    } catch {
      setAuthToken(null);

      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
      });
    } finally {
      set({
        isLoading: false,
        isInitialized: true,
      });
    }
  },

  logout: async () => {
    try {
      await authService.logout();
    } finally {
      setAuthToken(null);

      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: true,
      });
    }
  },
}));

export default useAuthStore;
