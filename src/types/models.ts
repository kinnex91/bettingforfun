

export interface Tournament {
  id: number;
  name: string;
  tournamentCategory: string | null;
  sportCategory: string | null;
  tournamentDescription: string | null;
  startDate: string | null;
  endDate: string | null;
  status: 'UPCOMING' | 'ONGOING' | 'FINISHED';
}

export interface Match {
   
  id: number;
  teamA: string;
  teamB: string;
  finalScoreA: number | null;
  finalScoreB: number | null;
  quoteTeamA: string;
  quoteTeamB: string;
  quoteDraw:  string;
  dateMatch: string;
  tournamentId?: number;
  tournament: Tournament;
}

export interface Bet {
  id: number;
  predictedScoreA: number;
  predictedScoreB: number;
  isExactScore: boolean;
  pointsEarned: number;
  user: {
    id: number;
  };
  match: Match;
}

export interface ExpertMatch {
   
  id: string;
  sportTitle: string;
  commenceTime: string;
  homeTeam: string;
  awayTeam: string;
  completed: boolean;
  lastUpdate: string;
  scores: Score[];
  match: ExpertMatch;



  _teamA: string;
  _teamB: string;
  _finalScoreA: number | null;
  _finalScoreB: number | null;
  _quoteTeamA: string;
  _quoteTeamB: string;
  _quoteDraw:  string;
  _dateMatch: string;
  _tournamentId?: number;
  _tournament: Tournament;
}

export interface ExpertBet {
  id: number;
  predictedScoreA: number;
  predictedScoreB: number;
  isExactScore: boolean;
  pointsEarned: number;
  user: {
    id: number;
  };
  expertmatch: ExpertMatch;
}


// Types pour les requêtes API
export interface CreateExpertBetRequest {
  predictedScoreA: number;
  predictedScoreB: number;
  user: {
    id: number;
  };
  expertmatch: {
    uuidEvent: string;
  };
}

export interface UpdateExpertBetRequest {
  id: number;
  predictedScoreA: number;
  predictedScoreB: number;
}


// Types pour les requêtes API
export interface CreateBetRequest {
  predictedScoreA: number;
  predictedScoreB: number;
  user: {
    id: number;
  };
  match: {
    id: string;
  };
}

export interface UpdateBetRequest {
  id: number;
  predictedScoreA: number;
  predictedScoreB: number;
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
  lastLoginDate?: Date;
}

export interface Sport {
  id: number;
  key: string | null;
  group: string;
  title: string;
  description: string;
  active: boolean;
  hasOutrights: boolean;

}

export interface Score {
  id: string;
  name: string;
  score: number;
}

export interface Event {
  id: string;
  sportTitle: string;
  commenceTime: string;
  homeTeam: string;
  awayTeam: string;
  completed: boolean;
  lastUpdate: string;
  scores: Score[];
  match: ExpertMatch;
}