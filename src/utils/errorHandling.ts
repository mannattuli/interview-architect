/**
 * Error Handling Utilities for Interview Architect
 * 
 * This module provides comprehensive error handling for the rule-based STAR coaching system.
 * All error handling is purely rule-based without AI/ML/NLP components.
 * 
 * RULE-BASED ERROR HANDLING LOGIC:
 * 1. Input validation errors - malformed or missing data
 * 2. State transition errors - invalid coaching state changes
 * 3. Scoring calculation errors - mathematical or data issues
 * 4. Question selection errors - missing or invalid questions
 * 5. User input processing errors - unexpected content format
 */

import { CoachingState, Question, STARComponent, ScoreBreakdown } from '@/types/star';

// Context type for error handling
export interface ErrorContext {
  [key: string]: string | number | boolean | null | undefined;
}

// Error classification enums
export enum ErrorType {
  INPUT_VALIDATION = 'input_validation',
  STATE_TRANSITION = 'state_transition',
  SCORING_CALCULATION = 'scoring_calculation',
  QUESTION_SELECTION = 'question_selection',
  USER_INPUT_PROCESSING = 'user_input_processing',
  COMPONENT_RENDERING = 'component_rendering',
  DATA_PERSISTENCE = 'data_persistence'
}

// Error severity levels
export enum ErrorSeverity {
  LOW = 'low',        // Minor issues, system continues normally
  MEDIUM = 'medium',  // Noticeable issues, some functionality affected
  HIGH = 'high',      // Major issues, significant functionality impacted
  CRITICAL = 'critical' // System-breaking issues, requires immediate attention
}

// Structured error interface
export interface AppError {
  type: ErrorType;
  severity: ErrorSeverity;
  message: string;
  userMessage: string;
  context?: ErrorContext;
  timestamp: Date;
  recoveryAction?: string;
}

// Default responses for different error scenarios
export const DEFAULT_RESPONSES = {
  // Input validation errors
  EMPTY_INPUT: "I notice you haven't entered a response yet. Please share your answer so I can help you structure it using the STAR method.",
  
  VERY_SHORT_INPUT: "Your response seems quite brief. For effective STAR method practice, try to provide more detail about the Situation, Task, Action, and Result.",
  
  INVALID_CHARACTERS: "I detected some unusual characters in your response. Please use standard text to describe your experience.",
  
  // State transition errors
  INVALID_STATE_TRANSITION: "Something went wrong with the coaching flow. Let me reset and we can start fresh with your question.",
  
  MISSING_QUESTION_CONTEXT: "I seem to have lost track of the current question. Let me help you select a new question to practice with.",
  
  // Scoring calculation errors
  SCORING_ERROR: "I encountered an issue while analyzing your response. Let me provide general feedback instead.",
  
  MISSING_SCORE_DATA: "I couldn't calculate all the scoring metrics, but I can still provide helpful feedback on your STAR structure.",
  
  // Question selection errors
  QUESTION_NOT_FOUND: "I couldn't find that specific question. Let me help you choose from our available practice questions.",
  
  INVALID_COMPANY_SELECTION: "That company option isn't available right now. Please choose from Google, Atlassian, or Canva, or try our general questions.",
  
  // User input processing errors
  PROCESSING_ERROR: "I had trouble processing your response. Could you please try rephrasing your answer?",
  
  UNEXPECTED_FORMAT: "Your response format was unexpected. Please provide your answer in regular text format.",
  
  // Component rendering errors
  COMPONENT_ERROR: "There was a display issue. Let me refresh the interface for you.",
  
  // Recovery suggestions
  GENERAL_RECOVERY: "Don't worry! Let's continue with your STAR method practice. You can try again or select a different question.",
  
  RESTART_SUGGESTION: "If you're experiencing issues, you can always restart by selecting a new question from the main menu."
};

// Rule-based error detection functions
export const detectInputErrors = (input: string): AppError | null => {
  const trimmedInput = input.trim();
  
  // Rule 1: Empty or whitespace-only input
  if (trimmedInput.length === 0) {
    return createError(
      ErrorType.INPUT_VALIDATION,
      ErrorSeverity.LOW,
      'User provided empty input',
      DEFAULT_RESPONSES.EMPTY_INPUT,
      { inputLength: input.length }
    );
  }
  
  // Rule 2: Very short input (less than 10 characters)
  if (trimmedInput.length < 10) {
    return createError(
      ErrorType.INPUT_VALIDATION,
      ErrorSeverity.LOW,
      'User input too short for meaningful analysis',
      DEFAULT_RESPONSES.VERY_SHORT_INPUT,
      { inputLength: trimmedInput.length }
    );
  }
  
  // Rule 3: Input contains only special characters or numbers
  const alphaCount = (trimmedInput.match(/[a-zA-Z]/g) || []).length;
  const alphaRatio = alphaCount / trimmedInput.length;
  
  if (alphaRatio < 0.3) {
    return createError(
      ErrorType.INPUT_VALIDATION,
      ErrorSeverity.MEDIUM,
      'Input contains insufficient alphabetic characters',
      DEFAULT_RESPONSES.INVALID_CHARACTERS,
      { alphaRatio, inputLength: trimmedInput.length }
    );
  }
  
  return null;
};

export const detectStateTransitionErrors = (
  currentState: CoachingState,
  targetState: CoachingState,
  context?: ErrorContext
): AppError | null => {
  // Rule 1: Invalid state transitions based on the coaching flow
  const validTransitions: Record<CoachingState, CoachingState[]> = {
    [CoachingState.INITIAL]: [CoachingState.COLLECTING_SITUATION, CoachingState.SCORING],
    [CoachingState.COLLECTING_SITUATION]: [CoachingState.COLLECTING_TASK],
    [CoachingState.COLLECTING_TASK]: [CoachingState.COLLECTING_ACTION],
    [CoachingState.COLLECTING_ACTION]: [CoachingState.COLLECTING_RESULT],
    [CoachingState.COLLECTING_RESULT]: [CoachingState.ASSEMBLING_ANSWER],
    [CoachingState.ASSEMBLING_ANSWER]: [CoachingState.SCORING],
    [CoachingState.SCORING]: [CoachingState.FEEDBACK],
    [CoachingState.FEEDBACK]: [CoachingState.INITIAL, CoachingState.COMPLETED],
    [CoachingState.COMPLETED]: [CoachingState.INITIAL]
  };
  
  if (!validTransitions[currentState]?.includes(targetState)) {
    return createError(
      ErrorType.STATE_TRANSITION,
      ErrorSeverity.MEDIUM,
      `Invalid state transition from ${currentState} to ${targetState}`,
      DEFAULT_RESPONSES.INVALID_STATE_TRANSITION,
      { currentState, targetState, context }
    );
  }
  
  return null;
};

export const detectScoringErrors = (
  components: Partial<STARComponent>,
  question: Question
): AppError | null => {
  // Rule 1: Missing required components for scoring
  if (!components) {
    return createError(
      ErrorType.SCORING_CALCULATION,
      ErrorSeverity.MEDIUM,
      'No STAR components provided for scoring',
      DEFAULT_RESPONSES.MISSING_SCORE_DATA,
      { componentsProvided: false, questionId: question.id }
    );
  }
  
  // Rule 2: Check if essential components are present
  const hasEssentialComponents = components.situation || components.task || components.action || components.result;
  
  if (!hasEssentialComponents) {
    return createError(
      ErrorType.SCORING_CALCULATION,
      ErrorSeverity.MEDIUM,
      'No essential STAR components found for scoring',
      DEFAULT_RESPONSES.SCORING_ERROR,
      { 
        hasSituation: !!components.situation,
        hasTask: !!components.task,
        hasAction: !!components.action,
        hasResult: !!components.result,
        questionId: question.id 
      }
    );
  }
  
  return null;
};

export const detectQuestionErrors = (question: Question | null): AppError | null => {
  // Rule 1: Missing question
  if (!question) {
    return createError(
      ErrorType.QUESTION_SELECTION,
      ErrorSeverity.HIGH,
      'Question object is null or undefined',
      DEFAULT_RESPONSES.QUESTION_NOT_FOUND
    );
  }
  
  // Rule 2: Invalid question structure
  if (!question.id || !question.text || !question.category) {
    return createError(
      ErrorType.QUESTION_SELECTION,
      ErrorSeverity.HIGH,
      'Question object missing required properties',
      DEFAULT_RESPONSES.QUESTION_NOT_FOUND,
      { questionId: question.id, hasText: !!question.text, hasCategory: !!question.category }
    );
  }
  
  return null;
};

// Helper function to create structured errors
export const createError = (
  type: ErrorType,
  severity: ErrorSeverity,
  message: string,
  userMessage: string,
  context?: ErrorContext,
  recoveryAction?: string
): AppError => ({
  type,
  severity,
  message,
  userMessage,
  context,
  timestamp: new Date(),
  recoveryAction
});

// Error recovery strategies
export const getRecoveryStrategy = (error: AppError): string => {
  switch (error.type) {
    case ErrorType.INPUT_VALIDATION:
      return "Prompt user to provide more detailed input following STAR structure";
    
    case ErrorType.STATE_TRANSITION:
      return "Reset coaching state to initial state";
    
    case ErrorType.SCORING_CALCULATION:
      return "Provide general feedback without detailed scoring";
    
    case ErrorType.QUESTION_SELECTION:
      return "Redirect to question selection interface";
    
    case ErrorType.USER_INPUT_PROCESSING:
      return "Request user to rephrase their response";
    
    case ErrorType.COMPONENT_RENDERING:
      return "Refresh component state and re-render";
    
    case ErrorType.DATA_PERSISTENCE:
      return "Continue without saving, notify user of temporary session";
    
    default:
      return "Provide general recovery guidance and restart option";
  }
};

// Fallback responses for critical errors
export const getCriticalErrorFallback = (): string => {
  return "I'm experiencing some technical difficulties, but don't worry! " +
         "You can continue practicing by selecting a new question. " +
         "The STAR method coaching will work normally once we start fresh. " +
         DEFAULT_RESPONSES.RESTART_SUGGESTION;
};

// Validation helpers
export const isValidInput = (input: string): boolean => {
  const error = detectInputErrors(input);
  return error === null;
};

export const isValidStateTransition = (
  currentState: CoachingState,
  targetState: CoachingState
): boolean => {
  const error = detectStateTransitionErrors(currentState, targetState);
  return error === null;
};

// Error logging (for development and debugging)
export const logError = (error: AppError): void => {
  if (process.env.NODE_ENV === 'development') {
    console.group(`🚨 ${error.severity.toUpperCase()} Error - ${error.type}`);
    console.log('Message:', error.message);
    console.log('User Message:', error.userMessage);
    console.log('Timestamp:', error.timestamp.toISOString());
    if (error.context) {
      console.log('Context:', error.context);
    }
    if (error.recoveryAction) {
      console.log('Recovery Action:', error.recoveryAction);
    }
    console.groupEnd();
  }
};

// Main error handler function
export const handleError = (error: AppError): {
  userMessage: string;
  recoveryAction: string;
  shouldResetState: boolean;
} => {
  logError(error);
  
  const recoveryAction = error.recoveryAction || getRecoveryStrategy(error);
  const shouldResetState = error.severity === ErrorSeverity.HIGH || error.severity === ErrorSeverity.CRITICAL;
  
  return {
    userMessage: error.userMessage,
    recoveryAction,
    shouldResetState
  };
};