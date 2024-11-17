import React, { useEffect } from 'react';
import { useDataGrid } from '../../hooks/useDataGrid';
import { tournamentApi } from '../../services/api';
import { Tournament } from '../../types/models';
import TournamentDataGrid from '../../components/DataGrid/TournamentDataGrid';

export default function UserTournaments() {
  const { data, loading, load } = useDataGrid<Tournament>({
    fetchData: async () => {
      const response = await tournamentApi.getAll();
      return response.data;
    },
  });

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Tournois disponibles</h1>
      <TournamentDataGrid 
        tournaments={data} 
        loading={loading}
      />
    </div>
  );
}