export type LifelineType = 
  | 'audienceBoard' 
  | 'sanketSuchak' 
  | 'mahaFlip' 
  | 'fiftyFifty'
  | 'audiencePoll' 
  | 'phoneAFriend' 
  | 'flipQuestion';

export type Language = 'en' | 'hi';

export interface ContestantAccount {
  id: string;
  name: string;
  email: string;
  pin: string;
  city: string;
  avatar: string;
  totalWinnings: number;
  gamesPlayed: number;
  highestLevel: number;
  joinedDate: string;
}

export interface Question {
  id: string;
  level: number; // 1 to 16
  prize: number;
  formattedPrize: string;
  formattedPrizeHi?: string;
  points?: number; // 1:1 with prize money (₹1 = 1 Point)
  formattedPoints?: string;
  isMahaSawal?: boolean;
  question: string;
  questionHi?: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  optionsHi?: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  category: string;
  categoryHi?: string;
  explanation?: string;
  explanationHi?: string;
}

export interface BuzzerQuestion {
  id: string;
  question: string;
  questionHi?: string;
  category: string;
  categoryHi?: string;
  items: {
    id: 'A' | 'B' | 'C' | 'D';
    text: string;
    textHi?: string;
  }[];
  correctSequence: ('A' | 'B' | 'C' | 'D')[];
  explanation: string;
  explanationHi?: string;
}

export interface RapidFireQuestion {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  category: string;
}

export interface PlayerLifelines {
  audienceBoard: boolean; // Default Active: True
  sanketSuchak: boolean;  // Default Active: True
  mahaFlip: boolean;      // Unlocked on correct Maha Sawal after 1st Padav (₹25,000)
  fiftyFifty: boolean;    // Unlocked via Super Sandook decision after 2nd Padav (₹5,00,000)
  // Backwards compatibility aliases
  audiencePoll?: boolean;
  phoneAFriend?: boolean;
  flipQuestion?: boolean;
}

export interface PlayerState {
  id: string;
  name: string;
  avatar: string;
  isHost: boolean;
  isReady: boolean;
  connected: boolean;
  currentQuestionIndex: number;
  prizeMoney: number;
  formattedPrize: string;
  prizePoints: number; // 1:1 with prize money
  formattedPoints: string;
  lifelines: PlayerLifelines;
  lockedAnswer: 'A' | 'B' | 'C' | 'D' | null;
  lockTimestamp?: number;
  isAnswerCorrect?: boolean | null;
  isEliminated: boolean;
  hasQuit: boolean;
  score: number; // For tie-breaking or accuracy metric
  superSandookPoints?: number;
  buzzerResponseTime?: number;
  buzzerCorrect?: boolean;
  achievements?: string[];
}

export type GameMode = 'live_online' | 'pass_and_play' | 'solo';

export type GamePhase = 
  | 'welcome' 
  | 'lobby' 
  | 'buzzer_round'
  | 'hotseat_selection'
  | 'countdown' 
  | 'question' 
  | 'maha_sawal'
  | 'locked' 
  | 'reveal' 
  | 'super_sandook'
  | 'lifeline_active' 
  | 'game_over' 
  | 'victory';

export interface AudiencePollResult {
  A: number;
  B: number;
  C: number;
  D: number;
}

export interface ExpertAdvice {
  expertName: string;
  expertTitle: string;
  recommendedOption: 'A' | 'B' | 'C' | 'D';
  confidence: number; // 0 to 100
  speech: string;
}

export interface RoomState {
  roomId: string;
  mode: GameMode;
  phase: GamePhase;
  players: PlayerState[];
  currentQuestionIndex: number;
  currentQuestion: Question;
  currentBuzzerQuestion?: BuzzerQuestion;
  timer: number;
  maxTimer: number;
  eliminatedOptions: ('A' | 'B' | 'C' | 'D')[];
  audiencePoll?: AudiencePollResult | null;
  expertAdvice?: ExpertAdvice | null;
  flippedQuestion?: boolean;
  winnerId?: string | null;
  hotseatPlayerId?: string | null;
  lastActionMessage?: string;
  turnPlayerId?: string; // For pass-and-play or hotseat turn
  superSandookDone?: boolean;
  mahaSawalDone?: boolean;
  questionsLadder?: Question[];
}

export interface SessionHistoryEntry {
  id: string;
  timestamp: number;
  formattedDate: string;
  playerName: string;
  playerAvatar?: string;
  mode: GameMode;
  levelReached: number;
  questionsCleared?: number;
  prizeMoney: number;
  formattedPrize: string;
  prizePoints: number;
  formattedPoints?: string;
  status: 'crorepati' | 'walked_away' | 'eliminated';
  result?: 'won' | 'walked_away' | 'eliminated';
  lifelinesUsed: string[];
  superSandookPoints?: number;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  prizeMoney: number;
  formattedPrize: string;
  prizePoints?: number; // 1:1 with prize money
  formattedPoints?: string;
  questionsCleared: number;
  mode: 'Live 2-Player' | 'Solo Hotseat' | 'Local 2-Player';
  accuracy: string;
  timestamp: number;
  formattedDate: string;
  achievements?: string[]; // e.g. ['Fastest Finger', 'Perfect Game', 'Crorepati', 'Maha Sawal Victor', 'Super Sandook Master']
}

export const PRIZE_LADDER: { 
  level: number; 
  prize: number; 
  formatted: string; 
  points: number;
  formattedPoints: string;
  isMilestone: boolean;
  isMahaSawal?: boolean;
  milestoneTitle?: string;
}[] = [
  { level: 16, prize: 70000000, formatted: '₹7,00,00,000', points: 70000000, formattedPoints: '7,00,00,000 PTS', isMilestone: true, milestoneTitle: 'Maha Jackpot 7 Crore' },
  { level: 15, prize: 10000000, formatted: '₹1,00,00,000', points: 10000000, formattedPoints: '1,00,00,000 PTS', isMilestone: true, milestoneTitle: '1 Crore Crorepati' },
  { level: 14, prize: 5000000, formatted: '₹50,00,000', points: 5000000, formattedPoints: '50,00,000 PTS', isMilestone: false },
  { level: 13, prize: 2500000, formatted: '₹25,00,000', points: 2500000, formattedPoints: '25,00,000 PTS', isMilestone: false },
  { level: 12, prize: 1250000, formatted: '₹12,50,000', points: 1250000, formattedPoints: '12,50,000 PTS', isMilestone: false },
  { level: 11, prize: 750000, formatted: '₹7,50,000', points: 750000, formattedPoints: '7,50,000 PTS', isMilestone: false },
  { level: 10, prize: 500000, formatted: '₹5,00,000', points: 500000, formattedPoints: '5,00,000 PTS', isMilestone: true, milestoneTitle: '2nd Padav & Super Sandook' },
  { level: 9, prize: 320000, formatted: '₹3,20,000', points: 320000, formattedPoints: '3,20,000 PTS', isMilestone: false },
  { level: 8, prize: 160000, formatted: '₹1,60,000', points: 160000, formattedPoints: '1,60,000 PTS', isMilestone: false },
  { level: 7, prize: 100000, formatted: '₹1,00,000', points: 100000, formattedPoints: '1,00,000 PTS', isMilestone: false },
  { level: 6, prize: 50000, formatted: '₹50,000', points: 50000, formattedPoints: '50,000 PTS', isMilestone: false },
  { level: 5, prize: 25000, formatted: '₹25,000', points: 25000, formattedPoints: '25,000 PTS', isMilestone: true, milestoneTitle: '1st Padav & Maha Sawal' },
  { level: 4, prize: 10000, formatted: '₹10,000', points: 10000, formattedPoints: '10,000 PTS', isMilestone: false },
  { level: 3, prize: 5000, formatted: '₹5,000', points: 5000, formattedPoints: '5,000 PTS', isMilestone: false },
  { level: 2, prize: 2000, formatted: '₹2,000', points: 2000, formattedPoints: '2,000 PTS', isMilestone: false },
  { level: 1, prize: 1000, formatted: '₹1,000', points: 1000, formattedPoints: '1,000 PTS', isMilestone: false },
];

export function getGuaranteedPrize(questionIndex: number): { prize: number; formatted: string; points: number; formattedPoints: string } {
  // questionIndex is 0-indexed: 4 is Q5 (Level 5 = ₹25,000), 9 is Q10 (Level 10 = ₹5,00,000)
  if (questionIndex >= 14) {
    return { prize: 10000000, formatted: '₹1,00,00,000', points: 10000000, formattedPoints: '1,00,00,000 PTS' };
  } else if (questionIndex >= 9) {
    // 2nd Padav = ₹5,00,000
    return { prize: 500000, formatted: '₹5,00,000', points: 500000, formattedPoints: '5,00,000 PTS' };
  } else if (questionIndex >= 4) {
    // 1st Padav = ₹25,000
    return { prize: 25000, formatted: '₹25,000', points: 25000, formattedPoints: '25,000 PTS' };
  }
  return { prize: 0, formatted: '₹0', points: 0, formattedPoints: '0 PTS' };
}
