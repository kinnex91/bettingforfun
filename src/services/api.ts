import axios from 'axios';
import { Tournament, Match, Bet } from '../types/models';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: {
                     'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
  },
});

// Tournament API
export const tournamentApi = {
  getAll: async () => {
    try {
      return await api.get<Tournament[]>('/tournaments');
    } catch (error) {
      console.error('Get tournaments error:', error);
      throw error;
    }
  },

  getById: async (id: number) => {
    try {
      return await api.get<Tournament>(`/tournaments/${id}`);
    } catch (error) {
      console.error('Get tournament error:', error);
      throw error;
    }
  },

  create: async (data: Partial<Tournament>) => {
    try {
      return await api.post<Tournament>('/tournaments', data);
    } catch (error) {
      console.error('Create tournament error:', error);
      throw error;
    }
  },

  update: async (id: number, data: Partial<Tournament>) => {
    try {
      return await api.put<Tournament>(`/tournaments/${id}`, data);
    } catch (error) {
      console.error('Update tournament error:', error);
      throw error;
    }
  },

  delete: async (id: number) => {
    try {
      return await api.delete(`/tournaments/${id}`);
    } catch (error) {
      console.error('Delete tournament error:', error);
      throw error;
    }
  }
};

// Match API
export const matchApi = {
  getAll: async () => {
    try {
      return await api.get<Match[]>('/matches');
    } catch (error) {
      console.error('Get matches error:', error);
      throw error;
    }
  },

  getById: async (id: number) => {
    try {
      return await api.get<Match>(`/matches/${id}`);
    } catch (error) {
      console.error('Get match error:', error);
      throw error;
    }
  },

  create: async (data: Partial<Match>) => {
    try {
      return await api.post<Match>('/matches', data);
    } catch (error) {
      console.error('Create match error:', error);
      throw error;
    }
  },

  update: async (id: number, data: Partial<Match>) => {
    try {
      return await api.put<Match>(`/matches/${id}`, data);
    } catch (error) {
      console.error('Update match error:', error);
      throw error;
    }
  },

  delete: async (id: number) => {
    try {
      return await api.delete(`/matches/${id}`);
    } catch (error) {
      console.error('Delete match error:', error);
      throw error;
    }
  }
};

// Bet API
export const betApi = {
  getAll: async () => {
    try {
      return await api.get<Bet[]>('/bets');
    } catch (error) {
      console.error('Get bets error:', error);
      throw error;
    }
  },

  getById: async (id: number) => {
    try {
      return await api.get<Bet>(`/bets/${id}`);
    } catch (error) {
      console.error('Get bet error:', error);
      throw error;
    }
  },

  getByUser: async (userId: number) => {
    try {
      return await api.get<Bet[]>(`/bets/user/${userId}`);
    } catch (error) {
      console.error('Get user bets error:', error);
      throw error;
    }
  },

  create: async (data: Partial<Bet>) => {
    try {
      return await api.post<Bet>('/bets', data);
    } catch (error) {
      console.error('Create bet error:', error);
      throw error;
    }
  },

  update: async (id: number, data: Partial<Bet>) => {
    try {
      return await api.put<Bet>(`/bets/${id}`, data);
    } catch (error) {
      console.error('Update bet error:', error);
      throw error;
    }
  },

  delete: async (id: number) => {
    try {
      return await api.delete(`/bets/${id}`);
    } catch (error) {
      console.error('Delete bet error:', error);
      throw error;
    }
  }
};

// Add request interceptor to handle auth
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Response error:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;