import React, { useEffect, useState } from 'react';
import BetDataGrid from '../../components/DataGrid/BetDataGrid';
import { useDataGrid } from '../../hooks/useDataGrid';
import { betApi } from '../../services/api';
import { Bet } from '../../types/models';
import { RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';

export default function BetsPage() {
  const { data, loading, load } = useDataGrid<Bet>({
    fetchData: async () => {
      const response = await betApi.getAll();
      return response.data;
    },
  });

  const [selectedBet, setSelectedBet] = useState<Bet | null>(null);

  useEffect(() => {
    load();
  }, []);

  const handleEditBet = async (updatedBet: Bet) => {
    try {
      await betApi.update(updatedBet.id, updatedBet);
      toast.success('Pari mis à jour avec succès');
      load();
    } catch (error) {
      toast.error('Erreur lors de la mise à jour du pari');
      console.error('Error updating bet:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Gestion des Paris</h1>
        <button
          onClick={() => load()}
          disabled={loading}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Rafraîchir
        </button>
      </div>
      <BetDataGrid 
        bets={data} 
        loading={loading}
        onRowClick={(bet) => setSelectedBet(bet)}
        onEditCommit={handleEditBet}
        isAdmin
      />
    </div>
  );
}