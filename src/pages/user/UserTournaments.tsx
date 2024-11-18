import React, { useEffect, useState } from 'react';
import { tournamentApi } from '../../services/api';
import { Tournament } from '../../types/models';
import TournamentDataGrid from '../../components/DataGrid/TournamentDataGrid';
import { RefreshCw } from 'lucide-react';

export default function UserTournaments() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(false);

  const loadTournaments = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await tournamentApi.getAll();
      setTournaments(response.data);
    } catch (error) {
      console.error('Error loading tournaments:', error);
    } finally {
      setLoading(false);
    }
  };

  // Charger les données une seule fois au montage
  useEffect(() => {
    loadTournaments();
  }, []); // Dépendances vides pour n'exécuter qu'au montage

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Tournois disponibles</h1>
        <button
          onClick={loadTournaments}
          disabled={loading}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Rafraîchir
        </button>
      </div>
      <TournamentDataGrid 
        tournaments={tournaments} 
        loading={loading}
      />
    </div>
  );
}