import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MatchDataGrid from '../../components/DataGrid/MatchDataGrid';
import EditMatchDialog from '../../components/Match/EditMatchDialog';
import { useDataGrid } from '../../hooks/useDataGrid';
import { matchApi } from '../../services/api';
import { Match } from '../../types/models';
import { Plus, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';

export default function MatchesPage() {
  const navigate = useNavigate();
  const { data, loading, load } = useDataGrid<Match>({
    fetchData: async () => {
      const response = await matchApi.getAll();
      return response.data;
    },
  });

  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  useEffect(() => {
    load();
  }, []);

  const handleEditMatch = async (updatedMatch: Match) => {
    try {
      await matchApi.update(updatedMatch.id, updatedMatch);
      toast.success('Match mis à jour avec succès');
      setSelectedMatch(null);
      load(); // Recharger la liste
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la mise à jour du match';
      toast.error(errorMessage);
      console.error('Error updating match:', error);
    }
  };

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
        onRowClick={(match) => setSelectedMatch(match)}
        isAdmin
      />

      {selectedMatch && (
        <EditMatchDialog
          match={selectedMatch}
          open={!!selectedMatch}
          onClose={() => setSelectedMatch(null)}
          onSave={handleEditMatch}
        />
      )}
    </div>
  );
}