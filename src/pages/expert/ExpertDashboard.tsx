import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { Trophy, Target, Award } from 'lucide-react';
import PlaceBetDialog from '../../components/Bet/PlaceBetDialog';
import { Match, Bet } from '../../types/models';
import { betApi, matchApi } from '../../services/api';

export default function ExpertDashboard() {
  const { user } = useAuthStore();
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [userBets, setUserBets] = useState<Bet[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [existingBet, setExistingBet] = useState<Bet | null>(null);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const [selectedTournament, setSelectedTournament] = useState<string>(''); // State for tournament filter

  const totalPoints = Array.isArray(userBets)
    ? userBets.reduce((sum, bet) => sum + (bet.pointsEarned || 0), 0)
    : 0;

  useEffect(() => {
    const loadData = async () => {
      if (loading || !user) return;
      setLoading(true);

      try {
        const [betsResponse, matchesResponse] = await Promise.all([
          betApi.getByUser(user.id),
          matchApi.getAll(),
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
      ? userBets.find((bet) => bet.match.id === match.id)
      : null;
    setExistingBet(existingBet || null);
    setSelectedMatch(match);
  };

  const handleBetSuccess = () => {
    if (user) {
      betApi.getByUser(user.id).then((response) => {
        setUserBets(response.data || []);
      });
    }
  };

  const now = new Date();
  const { upcomingMatches, pastMatches } = matches.reduce(
    (acc, match) => {
      const matchDate = new Date(match.dateMatch);
      if (matchDate > now) {
        acc.upcomingMatches.push(match);
      } else {
        acc.pastMatches.push(match);
      }
      return acc;
    },
    {
      upcomingMatches: [] as Match[],
      pastMatches: [] as Match[],
    }
  );

  // Filter by selected tournament
  const filteredUpcomingMatches = selectedTournament
    ? upcomingMatches.filter(
      (match) => match.tournament?.name === selectedTournament
    )
    : upcomingMatches;

  const tournamentNames = Array.from(
    new Set(matches.map((match) => match.tournament?.name))
  ).filter(Boolean);

  upcomingMatches.sort(
    (a, b) => new Date(a.dateMatch).getTime() - new Date(b.dateMatch).getTime()
  );
  pastMatches.sort(
    (a, b) => new Date(b.dateMatch).getTime() - new Date(a.dateMatch).getTime()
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
      Exprt Mode : go to side bar to see new pages !
    </div>
  );
}
