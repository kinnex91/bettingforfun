export interface Tournament {
  id: number;
  name: string;
  tournamentCategory: string | null;
  sportCategory: string | null;
  tournamentDescription: string | null;
  startDate: string | null;
  endDate: string | null;
  status: 'UPCOMING' | 'ONGOING' | 'FINISHED';
  matchs?: Match[];
}

export interface Match {
  id: number;
  teamA: string;
  teamB: string;
  finalScoreA: number | null;
  finalScoreB: number | null;
  quoteTeamA: number;
  quoteTeamB: number;
  dateMatch: string;
  tournament?: Tournament;
  tournamentId?: number;
  bets?: Bet[];
}

export interface BetPrediction {
  scoreA: number;
  scoreB: number;
}

export interface Bet {
  id: number;
  userId: number;
  matchId: number;
  match: Match;
  prediction: BetPrediction;
  points?: number;
  status: 'PENDING' | 'SETTLED';
  createdAt: string;
}

export interface User {
  id: number;
  username: string | null;
  email: string;
  isAdmin: boolean;
  totalPoints?: number;
  isEmailVerified?: boolean;
  isValidated?: boolean;
  emailVerificationToken?: string;
  inscriptionDateTimeInLong?: string;
}