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

export default function UserDashboard() {
  const { user } = useAuthStore();
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [userBets, setUserBets] = useState<Bet[]>([]);
  const [existingBet, setExistingBet] = useState<Bet | null>(null);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [groupedMatches, setGroupedMatches] = useState<GroupedMatches[]>([]);

  const stats = [
    { name: 'Paris en cours', value: '12', icon: Target, color: 'bg-blue-500' },
    { name: 'Points totaux', value: '156', icon: Award, color: 'bg-green-500' },
    { name: 'Tournois actifs', value: '3', icon: Trophy, color: 'bg-purple-500' },
  ];

  useEffect(() => {
    // Mock data for tournaments and matches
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
      }
    ];

    // Group matches by tournament
    const grouped = mockTournaments.map(tournament => ({
      tournament,
      matches: mockMatches.filter(match => {
        if (tournament.id === 1) return [1, 2, 4].includes(match.id);
        if (tournament.id === 2) return [3].includes(match.id);
        if (tournament.id === 3) return [5].includes(match.id);
        return false;
      }),
      isExpanded: true // Initially expanded
    }));

    setGroupedMatches(grouped);

    const mockBets: Bet[] = [
      {
        id: 1,
        userId: user?.id || 0,
        matchId: 2,
        prediction: { teamA: 2, teamB: 1 },
        status: 'PENDING',
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        userId: user?.id || 0,
        matchId: 1,
        prediction: { teamA: 3, teamB: 1 },
        status: 'PENDING',
        createdAt: new Date().toISOString(),
      },
      {
        id: 3,
        userId: user?.id || 0,
        matchId: 5,
        prediction: { teamA: 3, teamB: 2 },
        status: 'PENDING',
        createdAt: new Date().toISOString(),
      }
    ];
    setUserBets(mockBets);
  }, [user]);

  const handleBetClick = (match: Match) => {
    const existingBet = userBets.find(bet => bet.matchId === match.id);
    const matchDate = new Date(match.dateMatch);
    const now = new Date();

    if (existingBet && matchDate <= now) {
      setShowErrorDialog(true);
      return;
    }

    setExistingBet(existingBet || null);
    setSelectedMatch(match);
  };

  const toggleTournament = (tournamentId: number) => {
    setGroupedMatches(prev => prev.map(group => 
      group.tournament.id === tournamentId 
        ? { ...group, isExpanded: !group.isExpanded }
        : group
    ));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">
        Bienvenue, {user?.username}
      </h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white overflow-hidden shadow rounded-lg"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 rounded-md p-3 ${stat.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.name}
                      </dt>
                      <dd className="text-lg font-semibold text-gray-900">
                        {stat.value}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white shadow rounded-lg divide-y divide-gray-200">
        {groupedMatches.map(({ tournament, matches, isExpanded }) => (
          <div key={tournament.id} className="divide-y divide-gray-100">
            <button
              onClick={() => toggleTournament(tournament.id)}
              className="w-full px-4 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                {isExpanded ? (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-500" />
                )}
                <div className="text-left">
                  <h3 className="text-lg font-medium text-gray-900">
                    {tournament.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {tournament.tournamentCategory} - {new Date(tournament.startDate).toLocaleDateString()} au {new Date(tournament.endDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                {matches.length} match{matches.length > 1 ? 's' : ''}
              </span>
            </button>

            {isExpanded && (
              <div className="divide-y divide-gray-100">
                {matches.map((match) => {
                  const existingBet = userBets.find(bet => bet.matchId === match.id);
                  const matchDate = new Date(match.dateMatch);
                  const now = new Date();
                  const isMatchStarted = matchDate <= now;

                  return (
                    <div
                      key={match.id}
                      className="p-4 flex justify-between items-center hover:bg-gray-50"
                    >
                      <div className="flex-1 grid grid-cols-7 gap-4 items-center">
                        <div className="col-span-3 text-right font-medium">
                          {match.teamA}
                        </div>
                        <div className="text-center text-sm text-gray-500">VS</div>
                        <div className="col-span-3 text-left font-medium">
                          {match.teamB}
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-sm text-gray-500">
                          {new Date(match.dateMatch).toLocaleString()}
                        </div>
                        {existingBet ? (
                          <button
                            onClick={() => handleBetClick(match)}
                            className={`px-4 py-2 text-sm font-medium text-white rounded-md ${
                              isMatchStarted ? 'bg-gray-500 cursor-not-allowed' : 'bg-amber-600 hover:bg-amber-700'
                            }`}
                            disabled={isMatchStarted}
                          >
                            Modifier le pari
                          </button>
                        ) : (
                          <button
                            onClick={() => handleBetClick(match)}
                            className={`px-4 py-2 text-sm font-medium text-white rounded-md ${
                              isMatchStarted ? 'bg-gray-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                            }`}
                            disabled={isMatchStarted}
                          >
                            Parier
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedMatch && (
        <PlaceBetDialog
          match={selectedMatch}
          open={!!selectedMatch}
          onClose={() => {
            setSelectedMatch(null);
            setExistingBet(null);
          }}
          onSuccess={() => {
            setSelectedMatch(null);
            setExistingBet(null);
          }}
          existingBet={existingBet}
        />
      )}

      {showErrorDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Modification impossible
            </h3>
            <p className="text-gray-500">
              Impossible de modifier un pari car le match a déjà commencé.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowErrorDialog(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}