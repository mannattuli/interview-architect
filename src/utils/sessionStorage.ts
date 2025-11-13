/**
 * Session Storage Utilities for Interview Architect
 * 
 * This module provides utilities for persisting coaching sessions and tracking user progress.
 * All data is stored locally in the browser's localStorage for privacy and offline access.
 */

import { CoachingSession, Question, ScoreBreakdown } from '@/types/star';

// Storage keys
const STORAGE_KEYS = {
  SESSIONS: 'interview_architect_sessions',
  USER_STATS: 'interview_architect_user_stats',
  SETTINGS: 'interview_architect_settings'
} as const;

// User statistics interface
export interface UserStats {
  totalSessions: number;
  completedSessions: number;
  averageScore: number;
  bestScore: number;
  totalPracticeTime: number; // in minutes
  companiesAttempted: string[];
  favoriteCompany?: string;
  improvementTrend: number[]; // last 10 session scores
  lastActiveDate: Date;
}

// Session history entry
export interface SessionHistoryEntry {
  id: string;
  question: Question;
  completedAt: Date;
  duration: number; // in minutes
  finalScore?: number;
  attemptCount: number;
  wasCompleted: boolean;
  keyInsights: string[];
}

// User settings
export interface UserSettings {
  preferredCompany?: string;
  difficultyLevel: 'easy' | 'medium' | 'hard' | 'mixed';
  showDetailedFeedback: boolean;
  autoSaveProgress: boolean;
  reminderFrequency: 'daily' | 'weekly' | 'never';
}

/**
 * Save a completed coaching session to history
 */
export function saveSessionToHistory(session: CoachingSession): void {
  try {
    const sessions = getSessionHistory();
    const duration = Math.round((session.lastUpdated.getTime() - session.startTime.getTime()) / (1000 * 60));
    
    const historyEntry: SessionHistoryEntry = {
      id: session.id,
      question: session.question,
      completedAt: session.lastUpdated,
      duration,
      finalScore: session.scores?.overall,
      attemptCount: session.attemptCount,
      wasCompleted: !!session.scores,
      keyInsights: generateKeyInsights(session)
    };

    sessions.unshift(historyEntry); // Add to beginning
    
    // Keep only last 50 sessions
    if (sessions.length > 50) {
      sessions.splice(50);
    }

    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
    updateUserStats(historyEntry);
  } catch (error) {
    console.warn('Failed to save session to history:', error);
  }
}

/**
 * Get user's session history
 */
export function getSessionHistory(): SessionHistoryEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    if (!stored) return [];
    
    const sessions = JSON.parse(stored);
    // Convert date strings back to Date objects
    return sessions.map((session: SessionHistoryEntry) => ({
      ...session,
      completedAt: new Date(session.completedAt)
    }));
  } catch (error) {
    console.warn('Failed to load session history:', error);
    return [];
  }
}

/**
 * Get user statistics
 */
export function getUserStats(): UserStats {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_STATS);
    if (!stored) {
      return getDefaultUserStats();
    }
    
    const stats = JSON.parse(stored);
    return {
      ...stats,
      lastActiveDate: new Date(stats.lastActiveDate)
    };
  } catch (error) {
    console.warn('Failed to load user stats:', error);
    return getDefaultUserStats();
  }
}

/**
 * Update user statistics based on a new session
 */
function updateUserStats(sessionEntry: SessionHistoryEntry): void {
  try {
    const stats = getUserStats();
    
    stats.totalSessions += 1;
    if (sessionEntry.wasCompleted) {
      stats.completedSessions += 1;
    }
    
    if (sessionEntry.finalScore !== undefined) {
      // Update average score
      const totalScore = stats.averageScore * (stats.completedSessions - 1) + sessionEntry.finalScore;
      stats.averageScore = Math.round((totalScore / stats.completedSessions) * 10) / 10;
      
      // Update best score
      if (sessionEntry.finalScore > stats.bestScore) {
        stats.bestScore = sessionEntry.finalScore;
      }
      
      // Update improvement trend
      stats.improvementTrend.push(sessionEntry.finalScore);
      if (stats.improvementTrend.length > 10) {
        stats.improvementTrend.shift();
      }
    }
    
    // Update practice time
    stats.totalPracticeTime += sessionEntry.duration;
    
    // Update companies attempted
    if (sessionEntry.question.company && !stats.companiesAttempted.includes(sessionEntry.question.company)) {
      stats.companiesAttempted.push(sessionEntry.question.company);
    }
    
    // Update favorite company (most practiced)
    if (sessionEntry.question.company) {
      const companyCounts = getSessionHistory()
        .filter(s => s.question.company)
        .reduce((acc, s) => {
          const company = s.question.company!;
          acc[company] = (acc[company] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);
      
      const favoriteCompany = Object.entries(companyCounts)
        .sort(([,a], [,b]) => b - a)[0]?.[0];
      
      if (favoriteCompany) {
        stats.favoriteCompany = favoriteCompany;
      }
    }
    
    stats.lastActiveDate = new Date();
    
    localStorage.setItem(STORAGE_KEYS.USER_STATS, JSON.stringify(stats));
  } catch (error) {
    console.warn('Failed to update user stats:', error);
  }
}

/**
 * Get user settings
 */
export function getUserSettings(): UserSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!stored) {
      return getDefaultUserSettings();
    }
    
    return JSON.parse(stored);
  } catch (error) {
    console.warn('Failed to load user settings:', error);
    return getDefaultUserSettings();
  }
}

/**
 * Save user settings
 */
export function saveUserSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.warn('Failed to save user settings:', error);
  }
}

/**
 * Generate key insights from a coaching session
 */
function generateKeyInsights(session: CoachingSession): string[] {
  const insights: string[] = [];
  
  if (!session.scores) return insights;
  
  const { conciseness, impact, alignment, overall } = session.scores;
  
  // Overall performance insight
  if (overall >= 8) {
    insights.push("Excellent STAR structure and content quality");
  } else if (overall >= 6) {
    insights.push("Good foundation with room for improvement");
  } else {
    insights.push("Focus on strengthening STAR components");
  }
  
  // Specific area insights
  if (conciseness.score < 6) {
    insights.push("Work on being more concise and focused");
  }
  
  if (impact.score < 6) {
    insights.push("Include more strong action verbs and specific achievements");
  }
  
  if (alignment.score < 6 && session.question.company) {
    insights.push(`Better align your answer with ${session.question.company} values`);
  }
  
  // Attempt-based insights
  if (session.attemptCount > 1) {
    insights.push("Showed persistence and willingness to improve");
  }
  
  return insights;
}

/**
 * Get default user statistics
 */
function getDefaultUserStats(): UserStats {
  return {
    totalSessions: 0,
    completedSessions: 0,
    averageScore: 0,
    bestScore: 0,
    totalPracticeTime: 0,
    companiesAttempted: [],
    improvementTrend: [],
    lastActiveDate: new Date()
  };
}

/**
 * Get default user settings
 */
function getDefaultUserSettings(): UserSettings {
  return {
    difficultyLevel: 'mixed',
    showDetailedFeedback: true,
    autoSaveProgress: true,
    reminderFrequency: 'weekly'
  };
}

/**
 * Clear all stored data (for testing or reset purposes)
 */
export function clearAllData(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.SESSIONS);
    localStorage.removeItem(STORAGE_KEYS.USER_STATS);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  } catch (error) {
    console.warn('Failed to clear stored data:', error);
  }
}

/**
 * Export user data for backup purposes
 */
export function exportUserData(): string {
  try {
    const data = {
      sessions: getSessionHistory(),
      stats: getUserStats(),
      settings: getUserSettings(),
      exportDate: new Date()
    };
    
    return JSON.stringify(data, null, 2);
  } catch (error) {
    console.warn('Failed to export user data:', error);
    return '{}';
  }
}