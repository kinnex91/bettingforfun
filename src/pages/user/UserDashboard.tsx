import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { Trophy, Target, Award, ChevronDown, ChevronRight } from 'lucide-react';
import PlaceBetDialog from '../../components/Bet/PlaceBetDialog';
import { Match, Bet } from '../../types/models';
import { betApi, matchApi } from '../../services/api';

export default function UserDashboard() {
  const { user } = useAuthStore();
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [userBets, setUserBets] = useState<Bet[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [existingBet, setExistingBet] = useState<Bet | null>(null);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  // Calculer les points totaux
  const totalPoints = Array.isArray(userBets) 
    ? userBets.reduce((sum, bet) => sum + (bet.pointsEarned || 0), 0)
    : 0;

  // Charger les données une seule fois au montage
  useEffect(() => {
    const loadData = async () => {
      if (loading || !user) return;
      setLoading(true);
      
      try {
        // Charger les paris de l'utilisateur et les matchs
        const [betsResponse, matchesResponse] = await Promise.all([
          betApi.getByUser(user.id),
          matchApi.getAll()
        ]);

        setUserBets(betsResponse.data || []);
        setMatches(matchesResponse.data || []);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  const handleBetClick = (match: Match) => {
    const matchDate = new Date(match.dateMatch);
    const now = new Date();

    if (matchDate < now) {
      setShowErrorDialog(true);
      return;
    }

    const existingBet = Array.isArray(userBets) 
      ? userBets.find(bet => bet.match.id === match.id)
      : null;
    setExistingBet(existingBet || null);
    setSelectedMatch(match);
  };

  const handleBetSuccess = () => {
    // Recharger les paris de l'utilisateur
    if (user) {
      betApi.getByUser(user.id).then(response => {
        setUserBets(response.data || []);
      });
    }
  };

  // Trier et filtrer les matchs
  const now = new Date();
  const { upcomingMatches, pastMatches } = matches.reduce((acc, match) => {
    const matchDate = new Date(match.dateMatch);
    if (matchDate > now) {
      acc.upcomingMatches.push(match);
    } else {
      acc.pastMatches.push(match);
    }
    return acc;
  }, { 
    upcomingMatches: [] as Match[], 
    pastMatches: [] as Match[] 
  });

  // Trier les matchs
  upcomingMatches.sort((a, b) => new Date(a.dateMatch).getTime() - new Date(b.dateMatch).getTime());
  pastMatches.sort((a, b) => new Date(b.dateMatch).getTime() - new Date(a.dateMatch).getTime());

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Trophy className="h-6 w-6 text-indigo-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Matchs à venir
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {upcomingMatches.length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Target className="h-6 w-6 text-indigo-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Paris placés
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {Array.isArray(userBets) ? userBets.length : 0}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Award className="h-6 w-6 text-indigo-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Points totaux
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {totalPoints}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prochains matchs */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Prochains matchs
          </h3>
          
          <div className="space-y-4">
            {upcomingMatches.map(match => {
              const existingBet = Array.isArray(userBets) 
                ? userBets.find(bet => bet.match.id === match.id)
                : null;

              return (
                <div
                  key={match.id}
                  className="p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">
                        {match.teamA} vs {match.teamB}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(match.dateMatch).toLocaleString()}
                      </div>
                      {existingBet && (
                        <div className="text-sm text-indigo-600 mt-1">
                          Votre pari : {existingBet.predictedScoreA} - {existingBet.predictedScoreB}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handleBetClick(match)}
                      className={`px-4 py-2 text-sm font-medium rounded-md ${
                        existingBet
                          ? 'text-yellow-700 bg-yellow-100 hover:bg-yellow-200'
                          : 'text-white bg-indigo-600 hover:bg-indigo-700'
                      }`}
                    >
                      {existingBet ? 'Modifier' : 'Parier'}
                    </button>
                  </div>
                </div>
              );
            })}
            {upcomingMatches.length === 0 && (
              <p className="text-gray-500 text-center py-4">
                Aucun match à venir
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Matchs passés */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Matchs passés
          </h3>
          
          <div className="space-y-4">
            {pastMatches.map(match => {
              const existingBet = Array.isArray(userBets) 
                ? userBets.find(bet => bet.match.id === match.id)
                : null;

              return (
                <div
                  key={match.id}
                  className="p-4 border rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">
                        {match.teamA} vs {match.teamB}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(match.dateMatch).toLocaleString()}
                      </div>
                      {existingBet && (
                        <div className="text-sm text-indigo-600 mt-1">
                          Votre pari : {existingBet.predictedScoreA} - {existingBet.predictedScoreB}
                          {existingBet.pointsEarned > 0 && (
                            <span className="ml-2 text-green-600">
                              (+{existingBet.pointsEarned} points)
                            </span>
                          )}
                        </div>
                      )}
                      {match.finalScoreA !== null && match.finalScoreB !== null && (
                        <div className="text-sm font-medium text-gray-900 mt-1">
                          Score final : {match.finalScoreA} - {match.finalScoreB}
                        </div>
                      )}
                    </div>
                    {existingBet ? (
                      <span className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md">
                        Paris placé
                      </span>
                    ) : (
                      <span className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md">
                        Match terminé
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            {pastMatches.length === 0 && (
              <p className="text-gray-500 text-center py-4">
                Aucun match passé
              </p>
            )}
          </div>
        </div>
      </div>

      {selectedMatch && (
        <PlaceBetDialog
          match={selectedMatch}
          open={!!selectedMatch}
          onClose={() => setSelectedMatch(null)}
          onSuccess={handleBetSuccess}
          existingBet={existingBet}
        />
      )}

      {showErrorDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
            <h3 className="text-lg font-medium text-red-600 mb-4">
              Impossible de modifier un paris
            </h3>
            <p className="text-gray-600 mb-4">
              Le match a déjà commencé, vous ne pouvez plus modifier votre pari.
            </p>
            <button
              onClick={() => setShowErrorDialog(false)}
              className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}