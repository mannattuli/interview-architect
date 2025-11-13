/**
 * STAR Method Coaching System - Type Definitions
 * 
 * This file contains all type definitions for the rule-based STAR method coaching system.
 * The system is designed to be purely rule-based without any AI/ML/NLP components.
 */

// Core STAR method component structure
export interface STARComponent {
  situation: string;
  task: string;
  action: string;
  result: string;
}

// Coaching session states - defines the current step in the STAR method flow
export enum CoachingState {
  INITIAL = 'initial',                    // Waiting for initial answer
  COLLECTING_SITUATION = 'situation',     // Collecting Situation component
  COLLECTING_TASK = 'task',              // Collecting Task component
  COLLECTING_ACTION = 'action',          // Collecting Action component
  COLLECTING_RESULT = 'result',          // Collecting Result component
  ASSEMBLING_ANSWER = 'assembling',      // Combining components into final answer
  SCORING = 'scoring',                   // Calculating scores
  FEEDBACK = 'feedback',                 // Providing feedback and retry option
  COMPLETED = 'completed'                // Session completed successfully
}

// Question types supported by the system
export interface Question {
  id: string;
  text: string;
  category: 'general' | 'company-specific';
  company?: 'google' | 'atlassian' | 'canva';
  keywords?: string[];  // Company-specific value keywords for scoring
  difficulty?: 'easy' | 'medium' | 'hard';  // Question difficulty level
}

// Scoring system - purely rule-based calculations
export interface ScoreBreakdown {
  conciseness: {
    score: number;        // 0-10 scale
    wordCount: number;
    optimalRange: { min: number; max: number };
    feedback: string;
  };
  impact: {
    score: number;        // 0-10 scale
    actionVerbsFound: string[];
    totalActionVerbs: number;
    feedback: string;
  };
  alignment: {
    score: number;        // 0-10 scale
    keywordsFound: string[];
    totalKeywords: number;
    feedback: string;
  };
  overall: number;        // Average of all scores
}

// Coaching session data structure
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

// Message types for enhanced chat interface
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

// Rule-based validation results
export interface ValidationResult {
  isValid: boolean;
  feedback: string;
  suggestions: string[];
}

/**
 * RULE: Comprehensive list of high-impact action verbs for STAR method scoring
 * These are specifically chosen for their strength and impact in interview contexts
 */
export const ACTION_VERBS = [
  // Leadership & Management
  'led', 'managed', 'directed', 'supervised', 'coordinated', 'organized', 'guided', 'mentored', 'coached', 'facilitated',
  
  // Creation & Development  
  'created', 'developed', 'designed', 'built', 'implemented', 'established', 'launched', 'initiated', 'founded', 'pioneered',
  
  // Problem Solving & Analysis
  'solved', 'resolved', 'analyzed', 'investigated', 'diagnosed', 'troubleshot', 'optimized', 'debugged', 'researched', 'evaluated',
  
  // Improvement & Innovation
  'improved', 'enhanced', 'streamlined', 'automated', 'refactored', 'upgraded', 'modernized', 'transformed', 'revolutionized', 'innovated',
  
  // Communication & Collaboration
  'presented', 'communicated', 'collaborated', 'negotiated', 'facilitated', 'influenced', 'persuaded', 'advocated', 'consulted', 'advised',
  
  // Achievement & Delivery
  'achieved', 'delivered', 'completed', 'executed', 'accomplished', 'exceeded', 'surpassed', 'attained', 'realized', 'fulfilled',
  
  // Strategic & Planning
  'planned', 'strategized', 'architected', 'designed', 'conceptualized', 'formulated', 'devised', 'orchestrated', 'structured', 'organized',
  
  // Technical & Specialized
  'programmed', 'coded', 'engineered', 'configured', 'deployed', 'integrated', 'migrated', 'scaled', 'maintained', 'administered',
  
  // Training & Development
  'trained', 'educated', 'taught', 'mentored', 'coached', 'developed', 'cultivated', 'nurtured', 'guided', 'empowered',
  
  // Results & Impact
  'increased', 'decreased', 'reduced', 'maximized', 'minimized', 'accelerated', 'generated', 'saved', 'earned', 'boosted'
] as const;

// Company-specific value keywords for alignment scoring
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

// Scoring thresholds and rules
export const SCORING_RULES = {
  conciseness: {
    optimal: { min: 100, max: 180 },  // Optimal word count range
    penalties: {
      tooShort: { threshold: 50, penalty: 3 },
      tooLong: { threshold: 250, penalty: 2 }
    }
  },
  impact: {
    excellent: { threshold: 4, score: 9 },    // 4+ action verbs = excellent
    good: { threshold: 2, score: 7 },         // 2-3 action verbs = good
    fair: { threshold: 1, score: 5 },         // 1 action verb = fair
    poor: { threshold: 0, score: 2 }          // 0 action verbs = poor
  },
  alignment: {
    excellent: { threshold: 3, score: 9 },    // 3+ keywords = excellent
    good: { threshold: 2, score: 7 },         // 2 keywords = good
    fair: { threshold: 1, score: 5 },         // 1 keyword = fair
    poor: { threshold: 0, score: 3 }          // 0 keywords = poor
  },
  retry: {
    threshold: 6,  // Overall score below 6 triggers retry option
    maxAttempts: 3 // Maximum retry attempts per question
  }
} as const;