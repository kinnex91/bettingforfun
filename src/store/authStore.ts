import { create } from 'zustand';
import {jwtDecode} from 'jwt-decode'; // Ensure correct import
import { toast } from 'react-toastify';
import { User } from '../types/models';

interface AuthState {
  user: User | null;
  token: string | null;
  isInitialized: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
  initAuth: () => void;
}

const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = jwtDecode<{ exp: number }>(token);
    if (!decoded.exp) return true;
    return decoded.exp * 1000 < Date.now();
  } catch (error) {
    console.error('Error checking token expiration:', error);
    return true;
  }
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isInitialized: false,
  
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
    toast.info('Vous avez été déconnecté.');
  },
  
  initAuth: () => {
    const token = localStorage.getItem('jwt');
    if (token && !isTokenExpired(token)) {
      try {
        const decoded = jwtDecode<{ id: number; email: string; isAdmin: boolean }>(token);
        set({
          user: { id: decoded.id, email: decoded.email, isAdmin: decoded.isAdmin, username:decoded.email },
          token,
          isInitialized: true,
        });
        return;
      } catch (error) {
        console.error('Error decoding JWT:', error);
        localStorage.removeItem('jwt');
      }
    }
    set({ user: null, token: null, isInitialized: true });
  },
}));
