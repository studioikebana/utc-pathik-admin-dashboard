
import axios, {
    type InternalAxiosRequestConfig,
  } from 'axios';
  
  const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
    },
    withCredentials: true,
  });
  
  export const setAuthToken = (token: string | null) => {
    if (token) {
      apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete apiClient.defaults.headers.common.Authorization;
    }
  };
  
  let refreshPromise: Promise<string> | null = null;
  
  interface RetryRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
  }
  
  apiClient.interceptors.response.use(
    (response) => response,
  
    async (error) => {
      const originalRequest = error.config as
        | RetryRequestConfig
        | undefined;
  
      if (
        error.response?.status !== 401 ||
        !originalRequest ||
        originalRequest._retry ||
        originalRequest.url?.includes('/auth/login') ||
        originalRequest.url?.includes('/auth/refresh') ||
        originalRequest.url?.includes('/auth/logout')
      ) {
        return Promise.reject(error);
      }
  
      originalRequest._retry = true;
  
      try {
        if (!refreshPromise) {
          refreshPromise = axios
            .post(
              `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
              {},
              {
                withCredentials: true,
                timeout: 15000,
              },
            )
            .then((response) => {
              const newAccessToken = response.data.accessToken as string;
  
              if (!newAccessToken) {
                throw new Error('Refresh response did not contain an access token.');
              }
  
              setAuthToken(newAccessToken);
  
              return newAccessToken;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }
  
        const newAccessToken = await refreshPromise;
  
        originalRequest.headers.set(
          'Authorization',
          `Bearer ${newAccessToken}`,
        );
  
        return apiClient(originalRequest);
      } catch (refreshError) {
        setAuthToken(null);
  
        const { default: useAuthStore } = await import(
          '../../stores/authStore'
        );
  
        useAuthStore.setState({
          user: null,
          accessToken: null,
          isAuthenticated: false,
          isLoading: false,
          isInitialized: true,
        });
  
        return Promise.reject(refreshError);
      }
    },
  );
  
  export default apiClient;
  