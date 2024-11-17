import React, { useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useDataGrid } from '../../hooks/useDataGrid';
import { betApi } from '../../services/api';
import { Bet } from '../../types/models';
import BetDataGrid from '../../components/DataGrid/BetDataGrid';

export default function UserBets() {
  const { user } = useAuthStore();
  const { data, loading, load } = useDataGrid<Bet>({
    fetchData: async () => {
      if (!user) return [];
      const response = await betApi.getByUser(user.id);
      return response.data;
    },
  });

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Mes Paris</h1>
      <BetDataGrid 
        bets={data} 
        loading={loading}
      />
    </div>
  );
}