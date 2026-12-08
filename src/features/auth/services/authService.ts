
import apiClient from '../../../lib/api/client';
import type {
  LoginCredentials,
  LoginResponse,
} from '../types/auth.types';

export interface AuthActionResponse {
  message: string;
  success?: boolean;
  expiresAt?: string;
}

export interface ForgotPasswordPayload {
  identifier: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

export interface ActivateAccountPayload {
  token: string;
  password: string;
}

const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      '/auth/login',
      credentials,
    );

    return response.data;
  },

  async refreshSession(): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      '/auth/refresh',
    );

    return response.data;
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  },

  async forgotPassword(
    payload: ForgotPasswordPayload,
  ): Promise<AuthActionResponse> {
    const response = await apiClient.post<AuthActionResponse>(
      '/auth/forgot-password',
      payload,
    );

    return response.data;
  },

  async resetPassword(
    payload: ResetPasswordPayload,
  ): Promise<AuthActionResponse> {
    const response = await apiClient.post<AuthActionResponse>(
      '/auth/reset-password',
      payload,
    );

    return response.data;
  },

  async activateAccount(
    payload: ActivateAccountPayload,
  ): Promise<AuthActionResponse> {
    const response = await apiClient.post<AuthActionResponse>(
      '/auth/activate-account',
      payload,
    );

    return response.data;
  },
};

export default authService;
