import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Send, Sparkles, RotateCcw, CheckCircle } from "lucide-react";
import ChatMessage from "./ChatMessage";
import { QuestionSelector } from './QuestionSelector';
import { 
  CoachingState, 
  CoachingSession, 
  STARComponent, 
  Question,
  Message,
  BotMessage,
  UserMessage,
  ScoreBreakdown
} from "@/types/star";
import { 
  validateSTARComponent, 
  assembleSTARAnswer, 
  calculateScores, 
  shouldOfferRetry, 
  generateProTipExample,
  generateKeyTakeaways,
  generateProgressIndicator,
  detectSTAROverlap,
  createDynamicSTARPrompt
} from "@/utils/starCoaching";

import { 
  detectInputErrors, 
  detectQuestionErrors, 
  detectScoringErrors,
  handleError,
  getCriticalErrorFallback,
  DEFAULT_RESPONSES,
  ErrorType,
  ErrorSeverity,
  createError
} from '@/utils/errorHandling';
import { saveSessionToHistory } from '@/utils/sessionStorage';

interface ChatInterfaceProps {
  onBack: () => void;
}

const ChatInterface = ({ onBack }: ChatInterfaceProps) => {
  // Core state management
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "bot",
      content: "Welcome to The Interview Architect! I'm here to help you master behavioral interviews using the STAR method. Would you like to start with a general question or practice for a specific company?",
      timestamp: new Date(),
      messageType: "instruction"
    } as BotMessage,
  ]);
  
  const [input, setInput] = useState("");
  const [showQuestionSelector, setShowQuestionSelector] = useState(true);
  const [currentSession, setCurrentSession] = useState<CoachingSession | null>(null);

  /**
   * RULE: Handles question selection and initializes coaching session
   */
  const handleQuestionSelect = (question: Question) => {
    setShowQuestionSelector(false);
    
    // Initialize new coaching session
    const session: CoachingSession = {
      id: Date.now().toString(),
      question,
      currentState: CoachingState.COLLECTING_SITUATION,
      initialAnswer: "",
      starComponents: {},
      assembledAnswer: "",
      attemptCount: 1,
      maxAttempts: 3,
      startTime: new Date(),
      lastUpdated: new Date()
    };
    
    setCurrentSession(session);
    
    // Add bot message with question and STAR introduction
    const botMessage: BotMessage = {
      id: Date.now().toString(),
      role: "bot",
      content: `Excellent choice! Here's your question:\n\n"${question.text}"\n\n🌟 **Let's tackle this using the STAR method** - a professional structure that recruiters love. We'll build your answer step-by-step:\n\n• **S**ituation: Set the scene\n• **T**ask: Your responsibility\n• **A**ction: What you did\n• **R**esult: The outcome\n\n**First, let's set the scene. What was the Situation?** Describe the context - when and where this happened, what project or role you were in.`,
      timestamp: new Date(),
      messageType: "question",
      coachingState: CoachingState.COLLECTING_SITUATION
    };
    
    setMessages(prev => [...prev, botMessage]);
  };

  /**
   * RULE: Processes user input based on current coaching state
   */
  const handleSend = () => {
    if (!input.trim() || !currentSession) return;

    // Add user message
    const userMessage: UserMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
      messageType: getCurrentMessageType()
    };

    setMessages(prev => [...prev, userMessage]);
    const userInput = input.trim();
    setInput("");

    // Process based on current state
    setTimeout(() => {
      processUserInput(userInput);
    }, 500);
  };

  /**
   * RULE: Gets current message type for user input based on coaching state
   */
  const getCurrentMessageType = (): UserMessage['messageType'] => {
    if (!currentSession) return 'confirmation';
    
    switch (currentSession.currentState) {
      case CoachingState.COLLECTING_SITUATION:
      case CoachingState.COLLECTING_TASK:
      case CoachingState.COLLECTING_ACTION:
      case CoachingState.COLLECTING_RESULT:
        return 'star-component';
      case CoachingState.FEEDBACK:
        return 'confirmation';
      default:
        return 'confirmation';
    }
  };

  /**
   * RULE: Disables input when in feedback state to encourage using CTAs
   */
  const isInputDisabled = () => {
    return currentSession?.currentState === CoachingState.FEEDBACK;
  };

  /**
   * RULE: Main processing logic for user input
   */
  const processUserInput = (userInput: string) => {
    if (!currentSession) {
      // Handle missing session error
      const sessionError = detectQuestionErrors(null);
      if (sessionError) {
        const errorResponse = handleError(sessionError);
        const botMessage: BotMessage = {
          id: Date.now().toString(),
          role: "bot",
          content: errorResponse.userMessage,
          timestamp: new Date(),
          messageType: "feedback"
        };
        setMessages(prev => [...prev, botMessage]);
        
        if (errorResponse.shouldResetState) {
          setShowQuestionSelector(true);
        }
      }
      return;
    }

    // Validate user input
    const inputError = detectInputErrors(userInput);
    if (inputError) {
      const errorResponse = handleError(inputError);
      const botMessage: BotMessage = {
        id: Date.now().toString(),
        role: "bot",
        content: errorResponse.userMessage,
        timestamp: new Date(),
        messageType: "feedback"
      };
      setMessages(prev => [...prev, botMessage]);
      return;
    }

    let updatedSession = { ...currentSession };
    let botResponse: BotMessage;

    try {
      switch (currentSession.currentState) {
        case CoachingState.COLLECTING_SITUATION:
          const situationValidation = validateSTARComponent('situation', userInput);
          if (situationValidation.isValid) {
            updatedSession.starComponents.situation = userInput;
            updatedSession.currentState = CoachingState.COLLECTING_TASK;
            botResponse = {
              id: Date.now().toString(),
              role: "bot",
              content: createDynamicSTARPrompt('situation', userInput),
              timestamp: new Date(),
              messageType: "instruction",
              coachingState: CoachingState.COLLECTING_TASK
            };
          } else {
            botResponse = createValidationFeedback('situation', situationValidation);
          }
          break;

        case CoachingState.COLLECTING_ACTION:
          // Check for overlap with Result component
          const actionOverlap = detectSTAROverlap(userInput, 'action');
          const actionValidation = validateSTARComponent('action', userInput);
          
          if (actionValidation.isValid) {
            updatedSession.starComponents.action = userInput;
            
            if (actionOverlap.hasResultContent) {
              // User mentioned results in their action - acknowledge and transition smoothly
              updatedSession.currentState = CoachingState.COLLECTING_RESULT;
              botResponse = {
                id: Date.now().toString(),
                role: "bot",
                content: `Excellent! I can see you achieved great outcomes. Let's focus on that result now.\n\n**What was the specific Result of your actions?** ${actionOverlap.resultHint ? `You mentioned ${actionOverlap.resultHint} - ` : ''}Tell me more about the measurable impact, feedback received, or positive outcomes.`,
                timestamp: new Date(),
                messageType: "instruction",
                coachingState: CoachingState.COLLECTING_RESULT
              };
            } else {
              updatedSession.currentState = CoachingState.COLLECTING_RESULT;
              botResponse = {
                id: Date.now().toString(),
                role: "bot",
                content: createDynamicSTARPrompt('action', userInput),
                timestamp: new Date(),
                messageType: "instruction",
                coachingState: CoachingState.COLLECTING_RESULT
              };
            }
          } else {
            botResponse = createValidationFeedback('action', actionValidation);
          }
          break;

        case CoachingState.COLLECTING_TASK:
          const taskValidation = validateSTARComponent('task', userInput);
          // Check for overlap with Action component
          const taskOverlap = detectSTAROverlap(userInput, 'task');
          
          if (taskValidation.isValid) {
            updatedSession.starComponents.task = userInput;
            
            if (taskOverlap.hasActionContent) {
              // User mentioned actions in their task - acknowledge and transition smoothly
              updatedSession.currentState = CoachingState.COLLECTING_ACTION;
              botResponse = {
                id: Date.now().toString(),
                role: "bot",
                content: `Great! I can see you took initiative. Let's dive deeper into your actions.\n\n**What specific Actions did you personally take?** ${taskOverlap.actionHint ? `You mentioned ${taskOverlap.actionHint} - ` : ''}Focus on the concrete steps you took and use strong action verbs like 'developed', 'led', 'implemented'.`,
                timestamp: new Date(),
                messageType: "instruction",
                coachingState: CoachingState.COLLECTING_ACTION
              };
            } else {
              updatedSession.currentState = CoachingState.COLLECTING_ACTION;
              botResponse = {
                id: Date.now().toString(),
                role: "bot",
                content: createDynamicSTARPrompt('task', userInput),
                timestamp: new Date(),
                messageType: "instruction",
                coachingState: CoachingState.COLLECTING_ACTION
              };
            }
          } else {
            botResponse = createValidationFeedback('task', taskValidation);
          }
          break;

        case CoachingState.COLLECTING_RESULT:
          const resultValidation = validateSTARComponent('result', userInput);
          if (resultValidation.isValid) {
            updatedSession.starComponents.result = userInput;
            updatedSession.currentState = CoachingState.ASSEMBLING_ANSWER;
            
            // Validate components before scoring
            const scoringError = detectScoringErrors(updatedSession.starComponents, updatedSession.question);
            if (scoringError) {
              const errorResponse = handleError(scoringError);
              botResponse = {
                id: Date.now().toString(),
                role: "bot",
                content: errorResponse.userMessage,
                timestamp: new Date(),
                messageType: "feedback"
              };
              break;
            }

            // Assemble and score the answer with error handling
            try {
              const assembledAnswer = assembleSTARAnswer(updatedSession.starComponents as STARComponent);
              const scores = calculateScores(assembledAnswer, updatedSession.question);
              
              updatedSession.assembledAnswer = assembledAnswer;
              updatedSession.scores = scores;
              updatedSession.currentState = CoachingState.FEEDBACK;
              
              botResponse = createFinalFeedback(assembledAnswer, scores, updatedSession);
              
              // Save completed session to history
              if (updatedSession.scores) {
                saveSessionToHistory(updatedSession);
              }
            } catch (error) {
              const scoringError = createError(
                ErrorType.SCORING_CALCULATION,
                ErrorSeverity.MEDIUM,
                `Error calculating scores: ${error}`,
                DEFAULT_RESPONSES.SCORING_ERROR,
                { error: String(error), questionId: updatedSession.question.id }
              );
              
              const errorResponse = handleError(scoringError);
              botResponse = {
                id: Date.now().toString(),
                role: "bot",
                content: errorResponse.userMessage,
                timestamp: new Date(),
                messageType: "feedback"
              };
            }
          } else {
            botResponse = createValidationFeedback('result', resultValidation);
          }
          break;

        default:
          botResponse = createDefaultResponse();
      }

      updatedSession.lastUpdated = new Date();
      setCurrentSession(updatedSession);
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
       // Handle any unexpected errors in the coaching flow
       const processingError = createError(
         ErrorType.USER_INPUT_PROCESSING,
         ErrorSeverity.HIGH,
         `Error in coaching flow: ${error}`,
         DEFAULT_RESPONSES.PROCESSING_ERROR,
         { error: String(error), currentState: currentSession.currentState }
       );
       
       const errorResponse = handleError(processingError);
       const botMessage: BotMessage = {
         id: Date.now().toString(),
         role: "bot",
         content: errorResponse.userMessage,
         timestamp: new Date(),
         messageType: "feedback"
       };
       setMessages(prev => [...prev, botMessage]);
     }
  };

  /**
   * RULE: Creates prompts for each STAR component
   */
  const createSTARPrompt = (component: keyof STARComponent): BotMessage => {
    const prompts = {
      situation: "Perfect! Now let's break this down using the STAR method.\n\n**Situation**: First, let's set the scene. In one sentence, what was the specific situation or context?",
      task: "Great context! \n\n**Task**: What was your specific responsibility or what needed to be accomplished?",
      action: "Excellent! \n\n**Action**: What specific actions did YOU personally take? Focus on your individual contributions.",
      result: "Perfect! \n\n**Result**: What was the outcome? Include specific, measurable results if possible."
    };

    return {
      id: Date.now().toString(),
      role: "bot",
      content: prompts[component],
      timestamp: new Date(),
      messageType: "instruction",
      coachingState: currentSession?.currentState
    };
  };

  /**
   * RULE: Creates validation feedback messages
   */
  const createValidationFeedback = (component: keyof STARComponent, validation: any): BotMessage => {
    let content = `${validation.feedback}\n\n`;
    
    if (validation.suggestions.length > 0) {
      content += "**Suggestions:**\n";
      validation.suggestions.forEach((suggestion: string, index: number) => {
        content += `${index + 1}. ${suggestion}\n`;
      });
    }
    
    content += `\nPlease try again with your ${component.toUpperCase()}:`;

    return {
      id: Date.now().toString(),
      role: "bot",
      content,
      timestamp: new Date(),
      messageType: "feedback",
      coachingState: currentSession?.currentState
    };
  };

  /**
   * RULE: Creates enhanced final feedback with assembled answer and scores
   */
  const createFinalFeedback = (assembledAnswer: string, scores: ScoreBreakdown, session: CoachingSession): BotMessage => {
    // Generate progress indicator
    const progressIndicator = generateProgressIndicator(session.attemptCount, scores.overall);
    
    // Generate pro tip example
    const proTip = generateProTipExample(assembledAnswer, scores, session.starComponents as STARComponent);
    
    // Generate key takeaways
    const keyTakeaways = generateKeyTakeaways(scores);
    
    let content = `🎉 **Excellent work! Here's your polished STAR answer:**\n\n`;
    content += `"${assembledAnswer}"\n\n`;
    
    // Progress indicator
    content += `${progressIndicator}\n\n`;
    
    // Score breakdown
    content += "📊 **Your Score Breakdown:**\n\n";
    content += `**Overall Score: ${scores.overall}/10**\n\n`;
    content += `• **Conciseness (${scores.conciseness.score}/10)**: ${scores.conciseness.feedback}\n\n`;
    content += `• **Impact (${scores.impact.score}/10)**: ${scores.impact.feedback}\n\n`;
    content += `• **Alignment (${scores.alignment.score}/10)**: ${scores.alignment.feedback}\n\n`;

    // Pro tip section
    if (scores.overall < 8) {
      content += `💡 **Pro Tip for ${proTip.focusArea}:**\n\n`;
      content += `Instead of: "${proTip.weakExample}"\n\n`;
      content += `Try: "${proTip.strongExample}"\n\n`;
    }
    
    // Key takeaways
    if (keyTakeaways.length > 0) {
      content += "🔑 **Key Takeaways:**\n\n";
      keyTakeaways.forEach(takeaway => {
        content += `${takeaway}\n\n`;
      });
    }

    // Enhanced call to action
    content += "👍 **You're making great progress!** Remember that practice leads to mastery.\n\n";
    
    if (shouldOfferRetry(scores.overall, session.attemptCount)) {
      content += "**What would you like to do next?**\n\n";
      content += "🔄 **1) Refine your answer** - Apply these improvements and try this question again to boost your score\n\n";
      content += "➡️ **2) Continue forward** - Move on to the next challenge\n\n";
      content += "💡 *Tip: Refining your answer helps reinforce the improvements and builds muscle memory for future interviews!*";
    } else if (scores.overall >= 8) {
      content += "🌟 **Outstanding answer!** You've mastered this question.\n\n";
      content += "**Ready for your next challenge?**\n\n";
      content += "➡️ **Continue to next question** - Keep building your interview skills\n\n";
      content += "🔄 **Practice more** - Try another question to maintain your momentum";
    } else {
      content += "**What's your next move?**\n\n";
      content += "🔄 **1) Perfect this answer** - Apply the feedback above for an even stronger response\n\n";
      content += "➡️ **2) New challenge** - Try a different question to broaden your skills";
    }

    return {
      id: Date.now().toString(),
      role: "bot",
      content,
      timestamp: new Date(),
      messageType: "score",
      coachingState: CoachingState.FEEDBACK,
      scores
    };
  };

  /**
   * RULE: Creates default response for unexpected states
   */
  const createDefaultResponse = (): BotMessage => {
    return {
      id: Date.now().toString(),
      role: "bot",
      content: "I'm not sure how to help with that right now. Let's continue with our STAR method practice. Please respond to the current question.",
      timestamp: new Date(),
      messageType: "instruction"
    };
  };

  /**
   * RULE: Handles retry functionality with enhanced conversation flow
   */
  const handleRetry = () => {
    if (!currentSession) return;

    // Save the current session before retrying
    if (currentSession.scores) {
      saveSessionToHistory(currentSession);
    }

    // Add confirmation message for retry choice
    const confirmationMessage: BotMessage = {
      id: Date.now().toString(),
      role: "bot",
      content: "🔄 **Excellent choice!** Let's refine your answer and make it even stronger. I'll guide you through the STAR method again, and you can apply the feedback we just discussed.",
      timestamp: new Date(),
      messageType: "instruction"
    };

    setMessages(prev => [...prev, confirmationMessage]);

    const retrySession: CoachingSession = {
      ...currentSession,
      currentState: CoachingState.COLLECTING_SITUATION,
      starComponents: {},
      assembledAnswer: "",
      scores: undefined,
      attemptCount: currentSession.attemptCount + 1,
      lastUpdated: new Date()
    };

    setCurrentSession(retrySession);

    // Add the question prompt after a brief delay
    setTimeout(() => {
      const botMessage: BotMessage = {
        id: Date.now().toString(),
        role: "bot",
        content: `Here's your question again:\n\n"${currentSession.question.text}"\n\n🌟 **Let's build an even better answer!** Remember the feedback from your previous attempt.\n\n**First, what was the Situation?** Set the scene with clear context about when and where this happened.`,
        timestamp: new Date(),
        messageType: "question",
        coachingState: CoachingState.COLLECTING_SITUATION
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  /**
   * RULE: Starts a new question with enhanced conversation flow
   */
  const handleNewQuestion = () => {
    // Add confirmation message for new question choice
    const confirmationMessage: BotMessage = {
      id: Date.now().toString(),
      role: "bot",
      content: "➡️ **Great decision!** You've completed this question successfully. Let's expand your skills with a new challenge that will help you practice different scenarios.",
      timestamp: new Date(),
      messageType: "instruction"
    };

    setMessages(prev => [...prev, confirmationMessage]);

    // Save current session if it has scores
    if (currentSession?.scores) {
      saveSessionToHistory(currentSession);
    }

    // Show question selector after a brief delay
    setTimeout(() => {
      setCurrentSession(null);
      setShowQuestionSelector(true);
      
      const botMessage: BotMessage = {
        id: Date.now().toString(),
        role: "bot",
        content: "🎯 **Choose your next challenge:**\n\nSelect a question that interests you or try a different company to broaden your interview skills. Each question will help you master different aspects of the STAR method.",
        timestamp: new Date(),
        messageType: "instruction"
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-foreground">Interview Practice</h1>
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">STAR Method Coaching</p>
              {currentSession && (
                <Badge variant="outline" className="text-xs">
                  {currentSession.currentState.replace('_', ' ').toLowerCase()}
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {currentSession?.scores && shouldOfferRetry(currentSession.scores.overall, currentSession.attemptCount) && (
              <Button variant="outline" size="sm" onClick={handleRetry}>
                <RotateCcw className="h-4 w-4 mr-1" />
                Retry
              </Button>
            )}
            {currentSession?.currentState === CoachingState.FEEDBACK && (
              <Button variant="outline" size="sm" onClick={handleNewQuestion}>
                <CheckCircle className="h-4 w-4 mr-1" />
                New Question
              </Button>
            )}
            <Sparkles className="h-5 w-5 text-accent" />
          </div>
        </div>
      </header>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto max-w-4xl px-4 py-8">
          <div className="space-y-6">
            {messages.map((message) => (
              <ChatMessage 
          key={message.id} 
          message={message} 
          onRetryQuestion={handleRetry}
          onNewQuestion={handleNewQuestion}
        />
            ))}
            
            {showQuestionSelector && (
              <div className="animate-slide-up">
                <QuestionSelector onSelect={handleQuestionSelect} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border bg-card shadow-soft">
        <div className="container mx-auto max-w-4xl px-4 py-4">
          <Card className="p-4 bg-background">
            <div className="flex gap-4">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={getInputPlaceholder()}
                disabled={isInputDisabled()}
                className={`min-h-[60px] resize-none ${isInputDisabled() ? 'opacity-50 cursor-not-allowed' : ''}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !isInputDisabled()) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <Button
                onClick={handleSend}
                variant="hero"
                size="icon"
                className="h-[60px] w-[60px] flex-shrink-0"
                disabled={!input.trim() || isInputDisabled()}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );

  /**
   * RULE: Provides contextual placeholder text based on coaching state
   */
  function getInputPlaceholder(): string {
    if (showQuestionSelector) return "Select a question to begin...";
    if (!currentSession) return "Type your answer here...";

    switch (currentSession.currentState) {
      case CoachingState.INITIAL:
        return "Share your initial answer to the question...";
      case CoachingState.COLLECTING_SITUATION:
        return "Describe the situation or context...";
      case CoachingState.COLLECTING_TASK:
        return "Explain your specific task or responsibility...";
      case CoachingState.COLLECTING_ACTION:
        return "Detail the actions YOU took...";
      case CoachingState.COLLECTING_RESULT:
        return "Share the results and outcomes...";
      default:
        return "Type your response...";
    }
  }
};

export default ChatInterface;


