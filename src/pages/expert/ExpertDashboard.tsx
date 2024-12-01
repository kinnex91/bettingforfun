import { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { Trophy, Target, Award } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ExpertMatch, ExpertBet } from '../../types/models';
import { expertbetApi, expertmatchApi } from '../../services/api';
import ExpertPlaceBetDialog from '../../components/Bet/ExpertPlaceBetDialog';

export default function ExpertDashboard() {
  const { user } = useAuthStore();
  const [selectedMatch, setSelectedMatch] = useState<ExpertMatch | null>(null);
  const [userBets, setUserBets] = useState<ExpertBet[]>([]);
  const [matches, setMatches] = useState<ExpertMatch[]>([]);
  const [existingBet, setExistingBet] = useState<ExpertBet | null>(null);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const [selectedTournament, setSelectedTournament] = useState<string>('');
  const [selectedSportTitle, setSelectedSportTitle] = useState<string>('');

  const totalPoints = Array.isArray(userBets)
    ? userBets.reduce((sum, bet) => sum + (bet.pointsEarned || 0), 0)
    : 0;

  // Ajoutez cette méthode en haut du composant après la définition des hooks.
  const navigate = useNavigate();

  const handleViewScoresClick = (match: ExpertMatch) => {
    const sportTitle = match.sportTitle || 'Unknown';
    const commenceTime = match._dateMatch;

    navigate(
      `/dashboard/scores?sportTitle=${encodeURIComponent(sportTitle)}&commenceTime=${encodeURIComponent(commenceTime)}`
    );
  };


  useEffect(() => {
    const loadData = async () => {
      if (loading || !user) return;
      setLoading(true);

      try {
        const [betsResponse, matchesResponse] = await Promise.all([
          expertbetApi.getByUser(user.id),
          expertmatchApi.getAll(),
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

  const [searchParams] = useSearchParams();

  const handleBetClick = (match: ExpertMatch) => {
    const matchDate = new Date(match._dateMatch);
    const now = new Date();

    if (matchDate < now) {
      setShowErrorDialog(true);
      return;
    }

    const existingBet = Array.isArray(userBets)
      ? userBets.find((bet) => bet.expertmatch.id === match.id)
      : null;
    setExistingBet(existingBet || null);
    setSelectedMatch(match);
  };

  const handleBetSuccess = () => {
    if (user) {
      expertbetApi.getByUser(user.id).then((response) => {
        setUserBets(response.data || []);
      });
    }
  };

  const now = new Date();


  const twoHoursInMillis = 2 * 60 * 60 * 1000;

  const { upcomingMatches, pastMatches } = matches.reduce(
    (acc, match) => {
      const matchDate = new Date(match._dateMatch).getTime();
      const nowTime = now.getTime();

      // Ajouter les matchs futurs ou commencés dans les deux dernières heures
      if (matchDate > nowTime || (nowTime - matchDate <= twoHoursInMillis)) {
        acc.upcomingMatches.push(match);
      } else {
        acc.pastMatches.push(match);
      }
      return acc;
    },
    {
      upcomingMatches: [] as ExpertMatch[],
      pastMatches: [] as ExpertMatch[],
    }
  );


  // Filter by selected tournament and sportTitle
  const filteredUpcomingMatches = upcomingMatches.filter((match) => {
    const matchesTournament = selectedTournament
      ? match._tournament?.name === selectedTournament
      : true;
    const matchesSportTitle = selectedSportTitle
      ? match.sportTitle === selectedSportTitle
      : true;

    return matchesTournament && matchesSportTitle;
  });

  // Filter by selected tournament and sportTitle
  const filteredPastcomingMatches = pastMatches.filter((match) => {
    const matchesTournament = selectedTournament
      ? match._tournament?.name === selectedTournament
      : true;
    const matchesSportTitle = selectedSportTitle
      ? match.sportTitle === selectedSportTitle
      : true;

    return matchesTournament && matchesSportTitle;
  });


  const tournamentNames = Array.from(
    new Set(matches.map((match) => match._tournament?.name))
  ).filter(Boolean);

  const sportTitles = Array.from(
    new Set(matches.map((match) => match.sportTitle))
  ).filter(Boolean);


  upcomingMatches.sort(
    (a, b) => new Date(a._dateMatch).getTime() - new Date(b._dateMatch).getTime()
  );
  pastMatches.sort(
    (a, b) => new Date(b._dateMatch).getTime() - new Date(a._dateMatch).getTime()
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Section */}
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
                    Upcoming Matches
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {filteredUpcomingMatches.length}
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
                    Placed Predicts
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
                    Total Points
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

      {/* Upcoming Matches Section */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex flex-col gap-4 mb-4">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Upcoming Matches
            </h3>

            <select
              value={selectedTournament}
              onChange={(e) => setSelectedTournament(e.target.value)}
              className="px-4 py-2 border rounded-md"
            >
              <option value="">All Tournaments</option>
              {tournamentNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>

            <select
              value={selectedSportTitle}
              onChange={(e) => setSelectedSportTitle(e.target.value)}
              className="px-4 py-2 border rounded-md"
            >


              <option value="">All Sports</option>
              <option key="Ligue 1 - France"
                value="Ligue 1 - France">Ligue 1 - France</option>
              {sportTitles.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4 mt-4">
            {filteredUpcomingMatches.map((match) => {
              const existingBet = Array.isArray(userBets)
                ? userBets.find((bet) => bet.expertmatch.id === match.id)
                : null;

              return (
                <div
                  key={match.id}
                  className="p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">
                        {match._teamA} vs {match._teamB}
                      </div>
                      <div className="text-sm text-gray-500">
                        <div>{new Date(match._dateMatch).toLocaleString()}</div>
                        <div>
                          {(() => {
                            const matchStartTime = new Date(match._dateMatch).getTime();
                            const now = Date.now();
                            const twoHoursInMillis = 2 * 60 * 60 * 1000;

                            if (now + twoHoursInMillis > matchStartTime) {
                              return (
                                <button
                                  onClick={() => handleViewScoresClick(match)}
                                  className="text-blue-500 hover:underline"
                                >
                                  View Scores
                                </button>
                              );
                            }
                            return null;
                          })()}
                        </div>
                      </div>


                      {existingBet && (
                        <div className="text-sm text-indigo-600 mt-1">
                          Your bet: {existingBet.predictedScoreA} -{' '}
                          {existingBet.predictedScoreB}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handleBetClick(match)}
                      className={`px-4 py-2 text-sm font-medium rounded-md ${existingBet
                        ? 'text-yellow-700 bg-yellow-100 hover:bg-yellow-200'


                        : 'text-white bg-indigo-600 hover:bg-indigo-700'
                        }`}
                    >
                      {existingBet ? 'Edit' : 'Predict'}
                    </button>
                  </div>
                </div>
              );
            })}
            {filteredUpcomingMatches.length === 0 && (
              <p className="text-gray-500 text-center py-4">
                No upcoming matches
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Past Matches Section */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Past Matches
          </h3>
          <div className="space-y-4">
            {filteredPastcomingMatches.map((match) => {
              const existingBet = Array.isArray(userBets)
                ? userBets.find((bet) => bet.expertmatch.id === match.id)
                : null;

              return (
                <div
                  key={match.id}
                  className="p-4 border rounded-lg bg-gray-50"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">
                        {match._teamA} vs {match._teamB}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(match._dateMatch).toLocaleString()}
                      </div>
                      {existingBet && (
                        <div className="text-sm text-indigo-600 mt-1">
                          Your bet: {existingBet.predictedScoreA} -{' '}
                          {existingBet.predictedScoreB}
                          {existingBet.pointsEarned > 0 && (
                            <span className="ml-2 text-green-600">
                              (+{existingBet.pointsEarned} points)
                            </span>
                          )}
                        </div>
                      )}
                      {match._finalScoreA !== null &&
                        match._finalScoreB !== null && (
                          <div className="text-sm font-medium text-gray-900 mt-1">
                            Final score: {match._finalScoreA} - {match._finalScoreB}
                          </div>
                        )}
                    </div>
                    {existingBet ? (
                      <span className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md">
                        Predicts made
                      </span>
                    ) : (
                      <span className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md">
                        Match ended
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            {filteredPastcomingMatches.length === 0 && (
              <p className="text-gray-500 text-center py-4">No past matches</p>
            )}
          </div>
        </div>
      </div>

      {selectedMatch && (
        <ExpertPlaceBetDialog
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
              Cannot modify bet
            </h3>
            <p className="text-gray-600 mb-4">
              The match has already started, you cannot modify your bet.
            </p>
            <button
              onClick={() => setShowErrorDialog(false)}
              className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
