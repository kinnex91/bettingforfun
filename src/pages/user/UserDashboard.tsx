import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { Trophy, Target, Award, ChevronDown, ChevronRight } from 'lucide-react';
import PlaceBetDialog from '../../components/Bet/PlaceBetDialog';
import { Match, Bet, Tournament } from '../../types/models';
import { betApi } from '../../services/api';

interface GroupedMatches {
  tournament: Tournament;
  matches: Match[];
  isExpanded: boolean;
}

// Mock data
const mockTournaments: Tournament[] = [
  {
    id: 1,
    name: 'Ligue 1 2023-2024',
    tournamentCategory: 'Football',
    sportCategory: 'Football',
    tournamentDescription: 'Championnat de France',
    startDate: '2023-08-01',
    endDate: '2024-05-30',
    status: 'ONGOING'
  },
  {
    id: 2,
    name: 'Champions League 2023-2024',
    tournamentCategory: 'Football',
    sportCategory: 'Football',
    tournamentDescription: 'Coupe d\'Europe',
    startDate: '2023-09-01',
    endDate: '2024-06-30',
    status: 'ONGOING'
  },
  {
    id: 3,
    name: 'Roland Garros 2026',
    tournamentCategory: 'Tennis',
    sportCategory: 'Tennis',
    tournamentDescription: 'Grand Chelem',
    startDate: '2026-05-20',
    endDate: '2026-06-10',
    status: 'UPCOMING'
  }
];

const mockMatches: Match[] = [
  {
    id: 1,
    teamA: 'PSG',
    teamB: 'Marseille',
    dateMatch: '2024-03-20T21:00:00',
    quoteTeamA: 1.8,
    quoteTeamB: 2.5,
    finalScoreA: null,
    finalScoreB: null,
    tournamentId: 1,
    tournament: mockTournaments[0]
  },
  {
    id: 2,
    teamA: 'Lyon',
    teamB: 'Monaco',
    dateMatch: '2024-03-21T19:00:00',
    quoteTeamA: 2.1,
    quoteTeamB: 1.9,
    finalScoreA: null,
    finalScoreB: null,
    tournamentId: 1,
    tournament: mockTournaments[0]
  },
  {
    id: 3,
    teamA: 'Real Madrid',
    teamB: 'Barcelona',
    dateMatch: '2025-03-15T20:00:00',
    quoteTeamA: 1.9,
    quoteTeamB: 2.2,
    finalScoreA: null,
    finalScoreB: null,
    tournamentId: 2,
    tournament: mockTournaments[1]
  },
  {
    id: 4,
    teamA: 'Lille',
    teamB: 'Lens',
    dateMatch: '2024-03-22T20:45:00',
    quoteTeamA: 2.3,
    quoteTeamB: 2.0,
    finalScoreA: null,
    finalScoreB: null,
    tournamentId: 1,
    tournament: mockTournaments[0]
  },
  {
    id: 5,
    teamA: 'Djokovic',
    teamB: 'Nadal',
    dateMatch: '2026-12-15T20:00:00',
    quoteTeamA: 1.7,
    quoteTeamB: 2.1,
    finalScoreA: null,
    finalScoreB: null,
    tournamentId: 3,
    tournament: mockTournaments[2]
  }
];

// Mock user bets
const mockUserBets: Bet[] = [
  {
    id: 1,
    predictedScoreA: 2,
    predictedScoreB: 1,
    isExactScore: false,
    pointsEarned: 0,
    user: { id: 1 },
    match: mockMatches[1],
    matchId: 2
  },
  {
    id: 2,
    predictedScoreA: 3,
    predictedScoreB: 2,
    isExactScore: false,
    pointsEarned: 0,
    user: { id: 1 },
    match: mockMatches[4],
    matchId: 5
  }
];

export default function UserDashboard() {
  const { user } = useAuthStore();
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [userBets, setUserBets] = useState<Bet[]>([]);
  const [existingBet, setExistingBet] = useState<Bet | null>(null);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [groupedMatches, setGroupedMatches] = useState<GroupedMatches[]>([]);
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
        // En développement, utiliser les données mockées
        if (import.meta.env.DEV) {
          setUserBets(mockUserBets);
          
          // Grouper les matchs par tournoi
          const grouped = mockTournaments.map(tournament => ({
            tournament,
            matches: mockMatches.filter(match => match.tournamentId === tournament.id),
            isExpanded: true
          }));
          
          setGroupedMatches(grouped);
        } else {
          // En production, appeler l'API
          const response = await betApi.getByUser(user.id);
          setUserBets(response.data || []);
          
          // TODO: Remplacer par les appels API réels pour les tournois et matchs
          const grouped = mockTournaments.map(tournament => ({
            tournament,
            matches: mockMatches.filter(match => match.tournamentId === tournament.id),
            isExpanded: true
          }));
          
          setGroupedMatches(grouped);
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  const toggleTournament = (tournamentId: number) => {
    setGroupedMatches(prev => prev.map(group => 
      group.tournament.id === tournamentId 
        ? { ...group, isExpanded: !group.isExpanded }
        : group
    ));
  };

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
      if (import.meta.env.DEV) {
        // En développement, simuler le rechargement avec les données mockées
        setUserBets(mockUserBets);
      } else {
        // En production, appeler l'API
        betApi.getByUser(user.id).then(response => {
          setUserBets(response.data || []);
        });
      }
    }
  };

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
                    Tournois actifs
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {groupedMatches.length}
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

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Prochains matchs
          </h3>
          
          <div className="space-y-4">
            {groupedMatches.map(group => (
              <div key={group.tournament.id} className="border rounded-lg">
                <button
                  onClick={() => toggleTournament(group.tournament.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
                >
                  <div className="flex items-center">
                    <Trophy className="h-5 w-5 text-indigo-600 mr-2" />
                    <span className="font-medium">{group.tournament.name}</span>
                  </div>
                  {group.isExpanded ? (
                    <ChevronDown className="h-5 w-5 text-gray-400" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  )}
                </button>

                {group.isExpanded && (
                  <div className="border-t">
                    {group.matches.map(match => {
                      const existingBet = Array.isArray(userBets) 
                        ? userBets.find(bet => bet.match.id === match.id)
                        : null;
                      const matchDate = new Date(match.dateMatch);
                      const now = new Date();
                      const isMatchStarted = matchDate < now;

                      return (
                        <div
                          key={match.id}
                          className="p-4 border-b last:border-b-0 hover:bg-gray-50"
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
                              } ${isMatchStarted ? 'opacity-50 cursor-not-allowed' : ''}`}
                              disabled={isMatchStarted}
                            >
                              {existingBet ? 'Modifier' : 'Parier'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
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