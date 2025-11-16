export interface STARComponent {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export enum CoachingState {
  INITIAL = 'initial',
  COLLECTING_SITUATION = 'situation',
  COLLECTING_TASK = 'task',
  COLLECTING_ACTION = 'action',
  COLLECTING_RESULT = 'result',
  ASSEMBLING_ANSWER = 'assembling',
  SCORING = 'scoring',
  FEEDBACK = 'feedback',
  COMPLETED = 'completed'
}

export interface Question {
  id: string;
  text: string;
  category: 'general' | 'company-specific';
  company?: 'google' | 'atlassian' | 'canva';
  keywords?: string[];
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface ScoreBreakdown {
  conciseness: {
    score: number;
    wordCount: number;
    optimalRange: { min: number; max: number };
    feedback: string;
  };
  impact: {
    score: number;
    actionVerbsFound: string[];
    totalActionVerbs: number;
    feedback: string;
  };
  alignment: {
    score: number;
    keywordsFound: string[];
    totalKeywords: number;
    feedback: string;
  };
  overall: number;
}

export interface CoachingSession {
  id: string;
  question: Question;
  currentState: CoachingState;
  initialAnswer: string;
  starComponents: Partial<STARComponent>;
  assembledAnswer: string;
  scores?: ScoreBreakdown;
  attemptCount: number;
  maxAttempts: number;
  startTime: Date;
  lastUpdated: Date;
}

export interface BaseMessage {
  id: string;
  role: 'bot' | 'user';
  content: string;
  timestamp: Date;
}

export interface BotMessage extends BaseMessage {
  role: 'bot';
  messageType: 'instruction' | 'question' | 'feedback' | 'score' | 'assembled-answer';
  coachingState?: CoachingState;
  scores?: ScoreBreakdown;
}

export interface UserMessage extends BaseMessage {
  role: 'user';
  messageType: 'initial-answer' | 'star-component' | 'confirmation';
  starComponent?: keyof STARComponent;
}

export type Message = BotMessage | UserMessage;

export interface ValidationResult {
  isValid: boolean;
  feedback: string;
  suggestions: string[];
}

export const ACTION_VERBS = [
  'led', 'managed', 'directed', 'supervised', 'coordinated', 'organized', 'guided', 'mentored', 'coached', 'facilitated',
  'created', 'developed', 'designed', 'built', 'implemented', 'established', 'launched', 'initiated', 'founded', 'pioneered',
  'solved', 'resolved', 'analyzed', 'investigated', 'diagnosed', 'troubleshot', 'optimized', 'debugged', 'researched', 'evaluated',
  'improved', 'enhanced', 'streamlined', 'automated', 'refactored', 'upgraded', 'modernized', 'transformed', 'revolutionized', 'innovated',
  'presented', 'communicated', 'collaborated', 'negotiated', 'facilitated', 'influenced', 'persuaded', 'advocated', 'consulted', 'advised',
  'achieved', 'delivered', 'completed', 'executed', 'accomplished', 'exceeded', 'surpassed', 'attained', 'realized', 'fulfilled',
  'planned', 'strategized', 'architected', 'designed', 'conceptualized', 'formulated', 'devised', 'orchestrated', 'structured', 'organized',
  'programmed', 'coded', 'engineered', 'configured', 'deployed', 'integrated', 'migrated', 'scaled', 'maintained', 'administered',
  'trained', 'educated', 'taught', 'mentored', 'coached', 'developed', 'cultivated', 'nurtured', 'guided', 'empowered',
  'increased', 'decreased', 'reduced', 'maximized', 'minimized', 'accelerated', 'generated', 'saved', 'earned', 'boosted'
] as const;

export const COMPANY_KEYWORDS = {
  google: [
    'innovation', 'scale', 'impact', 'user-focused', 'data-driven', 'collaboration',
    'technical excellence', 'bold', 'helpful', 'global', 'diverse', 'inclusive'
  ],
  atlassian: [
    'teamwork', 'collaboration', 'transparency', 'customer-obsessed', 'play as a team',
    'build with heart and balance', 'dont fuck the customer', 'be the change you seek'
  ],
  canva: [
    'user-centric', 'design', 'creativity', 'accessibility', 'empowerment', 'simplicity',
    'visual communication', 'democratizing design', 'inclusive', 'innovative'
  ]
} as const;

export const SCORING_RULES = {
  conciseness: {
    optimal: { min: 100, max: 180 },
    penalties: {
      tooShort: { threshold: 50, penalty: 3 },
      tooLong: { threshold: 250, penalty: 2 }
    }
  },
  impact: {
    excellent: { threshold: 4, score: 9 },
    good: { threshold: 2, score: 7 },
    fair: { threshold: 1, score: 5 },
    poor: { threshold: 0, score: 2 }
  },
  alignment: {
    excellent: { threshold: 3, score: 9 },
    good: { threshold: 2, score: 7 },
    fair: { threshold: 1, score: 5 },
    poor: { threshold: 0, score: 3 }
  },
  retry: {
    threshold: 6,
    maxAttempts: 3
  }
} as const;