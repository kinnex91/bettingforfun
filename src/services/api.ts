import axios, { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { Tournament, Match, Bet, User, CreateBetRequest, UpdateBetRequest, Sport, Event, Score, ExpertMatch, ExpertBet, CreateExpertBetRequest, UpdateExpertBetRequest } from '../types/models';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  },
});

const handleError = (error: unknown, context: string) => {
  const axiosError = error as AxiosError<{ message: string; error: string }>;
  if (axiosError.response?.data) {
    console.error(`${context}:`, axiosError.response.data);
    return Promise.reject(new Error(axiosError.response.data.message || 'Une erreur est survenue'));
  }
  const message = error instanceof Error ? error.message : 'Une erreur est survenue';
  console.error(`${context}:`, message);
  return Promise.reject(new Error(message));
};

api.interceptors.request.use((config) => {
  const jwt = localStorage.getItem('jwt');
  if (jwt) {
    config.headers.Authorization = `Bearer ${jwt}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      const errorData = error.response.data as any;
      if (errorData?.message === "Session expired or invalid token") {
        toast.error('Votre session a expiré. Veuillez vous reconnecter.');
        window.dispatchEvent(new CustomEvent('unauthorized'));
      } else {
        toast.error('Vous devez être connecté pour accéder à cette ressource.');
        window.dispatchEvent(new CustomEvent('unauthorized'));
      }
    }
    return Promise.reject(error);
  }
);

// Sport API
export const sportApi = {
  getAll: async () => {
    try {
      const response = await api.get<Sport[]>('/sports');
      return response.data;
    } catch (error) {
      return handleError(error, 'Get sports error');
    }
  }
};


// User API
export const userApi = {
  getAll: async () => {
    try {
      const response = await api.get<User[]>('/usersNotStandartRoot/all');
      return response;
    } catch (error) {
      return handleError(error, 'Get users error');
    }
  },

  getById: async (id: number) => {
    try {
      const response = await api.get<User>(`/usersNotStandartRoot/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Get user error');
    }
  },

  update: async (id: number, data: Partial<User>) => {
    try {
      const response = await api.patch<User>(`/usersNotStandartRoot/${id}`, data);
      return response;
    } catch (error) {
      return handleError(error, 'Update user error');
    }
  },

  delete: async (id: number) => {
    try {
      const response = await api.delete(`/usersNotStandartRoot/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Delete user error');
    }
  }
};

// Tournament API
export const tournamentApi = {
  getAll: async () => {
    try {
      const response = await api.get<Tournament[]>('/tournaments');
      return response;
    } catch (error) {
      return handleError(error, 'Get tournaments error');
    }
  },

  getById: async (id: number) => {
    try {
      const response = await api.get<Tournament>(`/tournaments/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Get tournament error');
    }
  },

  create: async (data: Partial<Tournament>) => {
    try {
      const response = await api.post<Tournament>('/tournaments', data);
      return response;
    } catch (error) {
      return handleError(error, 'Create tournament error');
    }
  },

  update: async (id: number, data: Partial<Tournament>) => {
    try {
      const response = await api.patch<Tournament>(`/tournaments/${id}`, data);
      return response;
    } catch (error) {
      return handleError(error, 'Update tournament error');
    }
  },

  delete: async (id: number) => {
    try {
      const response = await api.delete(`/tournaments/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Delete tournament error');
    }
  }
};

// Match API
export const matchApi = {
  getAll: async () => {
    try {
      const response = await api.get<Match[]>('/matches');
      return response;
    } catch (error) {
      return handleError(error, 'Get matches error');
    }
  },

  getById: async (id: number) => {
    try {
      const response = await api.get<Match>(`/matches/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Get match error');
    }
  },

  create: async (data: Partial<Match>) => {
    try {
      const response = await api.post<Match>('/matches', data);
      return response;
    } catch (error) {
      return handleError(error, 'Create match error');
    }
  },

  update: async (id: number, data: Partial<Match>) => {
    try {
      const response = await api.patch<Match>(`/matches/${id}`, data);
      return response;
    } catch (error) {
      return handleError(error, 'Update match error');
    }
  },

  delete: async (id: number) => {
    try {
      const response = await api.delete(`/matches/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Delete match error');
    }
  }
};

// Bet API
export const betApi = {
  getAll: async () => {
    try {
      const response = await api.get<Bet[]>('/bets');
      return response;
    } catch (error) {
      return handleError(error, 'Get bets error');
    }
  },

  getById: async (id: number) => {
    try {
      const response = await api.get<Bet>(`/bets/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Get predict error');
    }
  },

  getByUser: async (userId: number) => {
    try {
      const response = await api.get<Bet[]>(`/bets/user/${userId}`);
      return response;
    } catch (error) {
      return handleError(error, 'Get user bets error');
    }
  },

  create: async (data: CreateBetRequest) => {
    try {
      const response = await api.post<Bet>('/bets', data);
      return response;
    } catch (error) {
      return handleError(error, 'Create predict error');
    }
  },

  update: async (id: number, data: UpdateBetRequest) => {
    try {
      const response = await api.patch<Bet>(`/bets/${id}`, data);
      return response;
    } catch (error) {
      return handleError(error, 'Update predict error');
    }
  },

  delete: async (id: number) => {
    try {
      const response = await api.delete(`/bets/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Delete predict error');
    }
  }
};


// ExpertBet API
export const expertbetApi = {
  getAll: async () => {
    try {
      const response = await api.get<ExpertBet[]>('/expertbets');
      return response;
    } catch (error) {
      return handleError(error, 'Get expertbets error');
    }
  },

  getById: async (id: number) => {
    try {
      const response = await api.get<ExpertBet>(`/expertbets/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Get expertpredict error');
    }
  },

  getByUser: async (userId: number) => {
    try {
      const response = await api.get<ExpertBet[]>(`/expertbets/user/${userId}`);
      return response;
    } catch (error) {
      return handleError(error, 'Get user expertbets error');
    }
  },

  create: async (data: CreateExpertBetRequest) => {
    try {
      const response = await api.post<ExpertBet>('/expertbets', data);
      return response;
    } catch (error) {
      return handleError(error, 'Create expertpredict error');
    }
  },

  update: async (id: number, data: UpdateExpertBetRequest) => {
    try {
      const response = await api.patch<ExpertBet>(`/expertbets/${id}`, data);
      return response;
    } catch (error) {
      return handleError(error, 'Update expertpredict error');
    }
  },

  delete: async (id: number) => {
    try {
      const response = await api.delete(`/expertbets/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Delete expertpredict error');
    }
  }
};

// ExpertMatch API
export const expertmatchApi = {
  getAll: async () => {
    try {
      const response = await api.get<ExpertMatch[]>('/expertmatches');
      return response;
    } catch (error) {
      return handleError(error, 'Get expertmatches error');
    }
  },

  getById: async (id: number) => {
    try {
      const response = await api.get<ExpertMatch>(`/expertmatches/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Get expertmatch error');
    }
  },

  create: async (data: Partial<ExpertMatch>) => {
    try {
      const response = await api.post<ExpertMatch>('/expertmatches', data);
      return response;
    } catch (error) {
      return handleError(error, 'Create expertmatch error');
    }
  },

  update: async (id: number, data: Partial<ExpertMatch>) => {
    try {
      const response = await api.patch<ExpertMatch>(`/expertmatches/${id}`, data);
      return response;
    } catch (error) {
      return handleError(error, 'Update expertmatch error');
    }
  },

  delete: async (id: number) => {
    try {
      const response = await api.delete(`/expertmatches/${id}`);
      return response;
    } catch (error) {
      return handleError(error, 'Delete expertmatch error');
    }
  }
};

export const eventApi = {
  getAll: async () => {
    const response = await api.get<Event[]>('/events');
    return response.data;
  },
  getScores: async (eventId: string) => {
    const response = await api.get<Score[]>(`/events/${eventId}/scores`);
    return response.data;
  },
  getAllWithScores: async () => {
    try {
      const response = await api.get('/events/scores');
      return response.data;
    } catch (error) {
      return handleError(error, 'Get events with scores error');
    }
  },
};
export default api;