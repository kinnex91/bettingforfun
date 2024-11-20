import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { betApi, matchApi } from '../../services/api';
import { Bet, Match } from '../../types/models';
import BetDataGrid from '../../components/DataGrid/BetDataGrid';
import PlaceBetDialog from '../../components/Bet/PlaceBetDialog';
import { RefreshCw, Plus } from 'lucide-react';
import { toast } from 'react-toastify';

export default function UserBets() {
  const { user } = useAuthStore();
  const [bets, setBets] = useState<Bet[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedBet, setSelectedBet] = useState<Bet | null>(null);
  const [showMatchSelection, setShowMatchSelection] = useState(false);

  const loadData = async () => {
    if (!user || loading) return;
    setLoading(true);
    try {
      const [betsResponse, matchesResponse] = await Promise.all([
        betApi.getByUser(user.id),
        matchApi.getAll()
      ]);
      setBets(Array.isArray(betsResponse.data) ? betsResponse.data : []);
      setMatches(Array.isArray(matchesResponse.data) ? matchesResponse.data : []);
    } catch (error) {
      console.error('Error loading data:', error);
      setBets([]);
      setMatches([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleBetSuccess = () => {
    loadData();
    setSelectedMatch(null);
    setSelectedBet(null);
    setShowMatchSelection(false);
  };

  const getAvailableMatches = () => {
    const now = new Date();
    const userBetMatchIds = new Set(bets.map(bet => bet.match?.id));

    return matches.filter(match => {
      if (!match.dateMatch) return false;
      const matchDate = new Date(match.dateMatch);
      return matchDate > now && !userBetMatchIds.has(match.id);
    });
  };

  const handleBetClick = (bet: Bet) => {
    if (!bet.match?.dateMatch) return;
    
    const matchDate = new Date(bet.match.dateMatch);
    const now = new Date();

    if (matchDate < now) {
      toast.error('Impossible de modifier un pari pour un match déjà commencé');
      return;
    }

    setSelectedBet(bet);
    setSelectedMatch(bet.match);
  };

  const availableMatches = getAvailableMatches();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Mes Paris</h1>
        <div className="flex gap-2">
          <button
            onClick={loadData}
            disabled={loading}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className={`h-5 w-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Rafraîchir
          </button>
          <button
            onClick={() => setShowMatchSelection(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouveau Pari
          </button>
        </div>
      </div>

      <BetDataGrid 
        bets={bets} 
        loading={loading}
        onRowClick={handleBetClick}
      />

      {showMatchSelection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4">
            <h2 className="text-xl font-semibold mb-4">Sélectionner un match</h2>
            <div className="max-h-96 overflow-y-auto">
              {availableMatches.length > 0 ? (
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Match
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cotes
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {availableMatches.map((match) => (
                      <tr key={match.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {match.teamA} vs {match.teamB}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {new Date(match.dateMatch).toLocaleDateString()}
                          </div>
                          <div className="text-sm text-gray-500">
                            {new Date(match.dateMatch).toLocaleTimeString()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {match.teamA}: {match.quoteTeamA.toFixed(2)}
                          </div>
                          <div className="text-sm text-gray-900">
                            {match.teamB}: {match.quoteTeamB.toFixed(2)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button
                            onClick={() => {
                              setSelectedMatch(match);
                              setShowMatchSelection(false);
                            }}
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                          >
                            Parier
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-center text-gray-500 py-4">
                  Aucun match disponible pour parier
                </p>
              )}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setShowMatchSelection(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedMatch && (
        <PlaceBetDialog
          match={selectedMatch}
          open={!!selectedMatch}
          onClose={() => {
            setSelectedMatch(null);
            setSelectedBet(null);
          }}
          onSuccess={handleBetSuccess}
          existingBet={selectedBet}
        />
      )}
    </div>
  );
}