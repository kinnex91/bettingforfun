import { create } from 'zustand';
import { User } from '../types/models';
import { authService } from '../services/auth';
import { jwtDecode } from 'jwt-decode';

interface AuthState {
  user: User | null;
  token: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
  initAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('jwt'),
  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) {
      localStorage.setItem('jwt', token);
    } else {
      localStorage.removeItem('jwt');
    }
    set({ token });
  },
  logout: () => {
    localStorage.removeItem('jwt');
    set({ user: null, token: null });
  },
  initAuth: () => {
    const token = localStorage.getItem('jwt');
    if (token) {
      try {
        const decoded = jwtDecode<{ user: User }>(token);
        if (decoded.user) {
          set({ user: decoded.user, token });
        }
      } catch (error) {
        console.error('Error decoding JWT:', error);
        localStorage.removeItem('jwt');
        set({ user: null, token: null });
      }
    }
  }
}));