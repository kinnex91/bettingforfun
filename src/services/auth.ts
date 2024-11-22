import axios, { AxiosError } from 'axios';
import { User } from '../types/models';

interface LoginResponse {
  jwt: string;
  user: User;
  message?: string;
}

interface RegisterResponse {
  user: User;
  message?: string;
}

interface AuthError {
  message: string;
  status?: number;
}

const API_BASE_URL = import.meta.env.VITE_API_URL;

const handleAuthError = (error: unknown): AuthError => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message: string }>;
    if (axiosError.response?.data?.message === 'Error-601') {
      return {
        message: 'Un compte existe déjà avec cet email',
        status: axiosError.response.status
      };
    }
    return {
      message: axiosError.response?.data?.message || 'Erreur de connexion',
      status: axiosError.response?.status
    };
  }
  return {
    message: error instanceof Error ? error.message : 'Une erreur est survenue'
  };
};

export const authService = {
  login: async (email: string, password: string): Promise<{
    user: User;
    jwt: string;
    message?: string;
  }> => {
    try {
      const response = await axios.post<LoginResponse>(
        `${API_BASE_URL}/auth/login`,
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-Custom-Origin': 'http://localhost:15002',
            'X-Custom-Referer': 'http://localhost:15002/',
          },
          withCredentials: false
        }
      );

      const { jwt, user } = response.data;
      localStorage.setItem('jwt', jwt);

      return { user, jwt, message: response.data.message };
    } catch (error) {
      const authError = handleAuthError(error);
      throw new Error(authError.message);
    }
  },

  loginWithGoogle: async (credential: string): Promise<{
    user: User;
    jwt: string;
    message?: string;
  }> => {
    try {
      const response = await axios.post<LoginResponse>(
        `${API_BASE_URL}/auth/google`,
        { credential },
        {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
          withCredentials: false
        }
      );

      const { jwt, user } = response.data;
      localStorage.setItem('jwt', jwt);

      return { user, jwt, message: response.data.message };
    } catch (error) {
      const authError = handleAuthError(error);
      throw new Error(authError.message);
    }
  },

  register: async (email: string, password: string): Promise<{
    user: User;
    message?: string;
  }> => {
    try {
      const response = await axios.post<LoginResponse>(
        `${API_BASE_URL}/auth/login`,
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
          withCredentials: false
        }
      );

      return { 
        user: response.data.user,
        message: response.data.message || 'Inscription réussie ! Veuillez vérifier votre email.'
      };
    } catch (error) {
      const authError = handleAuthError(error);
      throw new Error(authError.message);
    }
  },

  logout: () => {
    try {
      localStorage.removeItem('jwt');
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  getCurrentUser: (): boolean => {
    try {
      const jwt = localStorage.getItem('jwt');
      return Boolean(jwt);
    } catch (error) {
      console.error('Get current user error:', error);
      return false;
    }
  }
};