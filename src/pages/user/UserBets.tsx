import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { betApi } from '../../services/api';
import { Bet } from '../../types/models';
import BetDataGrid from '../../components/DataGrid/BetDataGrid';
import { RefreshCw } from 'lucide-react';

export default function UserBets() {
  const { user } = useAuthStore();
  const [bets, setBets] = useState<Bet[]>([]);
  const [loading, setLoading] = useState(false);

  const loadBets = async () => {
    if (!user || loading) return;
    setLoading(true);
    try {
      const response = await betApi.getByUser(user.id);
      setBets(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Error loading bets:', error);
      setBets([]);
    } finally {
      setLoading(false);
    }
  };

  // Charger les données une seule fois au montage
  useEffect(() => {
    loadBets();
  }, [user]); // Dépendance à user pour recharger si l'utilisateur change

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Mes Paris</h1>
        <button
          onClick={loadBets}
          disabled={loading}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Rafraîchir
        </button>
      </div>
      <BetDataGrid 
        bets={bets} 
        loading={loading}
      />
    </div>
  );
}