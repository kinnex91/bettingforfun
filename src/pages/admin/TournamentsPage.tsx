import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TournamentDataGrid from '../../components/DataGrid/TournamentDataGrid';
import EditTournamentDialog from '../../components/Tournament/EditTournamentDialog';
import { useDataGrid } from '../../hooks/useDataGrid';
import { tournamentApi } from '../../services/api';
import { Tournament } from '../../types/models';
import { Plus, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';

export default function TournamentsPage() {
  const navigate = useNavigate();
  const { data, loading, load, error } = useDataGrid<Tournament>({
    fetchData: async () => {
      try {
        const response = await tournamentApi.getAll();
        return response.data;
      } catch (error) {
        console.error('Error fetching tournaments:', error);
        throw error;
      }
    },
  });

  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);

  useEffect(() => {
    load();
  }, []);

  const handleEditTournament = async (updatedTournament: Tournament) => {
    try {
      await tournamentApi.update(updatedTournament.id, updatedTournament);
      toast.success('Tournoi mis à jour avec succès');
      setSelectedTournament(null);
      load(); // Recharger la liste
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la mise à jour du tournoi';
      toast.error(errorMessage);
      console.error('Error updating tournament:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Gestion des Tournois</h1>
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
            onClick={() => navigate('/admin/tournaments/new')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouveau Tournoi
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Erreur lors du chargement des tournois
              </h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error.message}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <TournamentDataGrid 
        tournaments={data} 
        loading={loading}
        onRowClick={(tournament) => setSelectedTournament(tournament)}
        isAdmin
      />

      {selectedTournament && (
        <EditTournamentDialog
          tournament={selectedTournament}
          open={!!selectedTournament}
          onClose={() => setSelectedTournament(null)}
          onSave={handleEditTournament}
        />
      )}
    </div>
  );
}