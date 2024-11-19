import React, { useEffect, useState } from 'react';
import { matchApi } from '../../services/api';
import { Match } from '../../types/models';
import MatchDataGrid from '../../components/DataGrid/MatchDataGrid';
import { RefreshCw } from 'lucide-react';

export default function UserMatches() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);

  const loadMatches = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await matchApi.getAll();
      setMatches(response.data || []);
    } catch (error) {
      console.error('Error loading matches:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMatches();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Liste des Matchs</h1>
        <button
          onClick={loadMatches}
          disabled={loading}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Rafraîchir
        </button>
      </div>
      <MatchDataGrid 
        matches={matches} 
        loading={loading}
        isAdmin={false}
      />
    </div>
  );
}