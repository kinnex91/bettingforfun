import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MatchDataGrid from '../../components/DataGrid/MatchDataGrid';
import { useDataGrid } from '../../hooks/useDataGrid';
import { matchApi } from '../../services/api';
import { Match } from '../../types/models';
import { Plus, RefreshCw } from 'lucide-react';

export default function MatchesPage() {
  const navigate = useNavigate();
  const { data, loading, load } = useDataGrid<Match>({
    fetchData: async () => {
      const response = await matchApi.getAll();
      return response.data;
    },
  });

  // Charger les données uniquement au montage du composant
  useEffect(() => {
    load();
  }, []); // Dépendance vide pour n'exécuter qu'au montage

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Gestion des Matchs</h1>
        <div className="flex gap-2">
          <button
            onClick={() => load()}
            disabled={loading}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className={`h-5 w-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Rafraîchir
          </button>
          <button
            onClick={() => navigate('/admin/matches/new')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouveau Match
          </button>
        </div>
      </div>
      <MatchDataGrid 
        matches={data} 
        loading={loading}
        onRowClick={(match) => navigate(`/admin/matches/${match.id}`)}
      />
    </div>
  );
}