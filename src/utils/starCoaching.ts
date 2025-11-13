/**
 * STAR Method Coaching Engine - Rule-Based Logic
 * 
 * This module contains all the rule-based logic for coaching users through the STAR method.
 * NO AI/ML/NLP components are used - all logic is based on explicit rules and string matching.
 */

import {
  CoachingState,
  STARComponent,
  ScoreBreakdown,
  ValidationResult,
  ACTION_VERBS,
  COMPANY_KEYWORDS,
  SCORING_RULES,
  Question
} from '@/types/star';

/**
 * RULE: Validates user input for each STAR component
 * Logic: Checks minimum length and provides specific feedback
 */
export function validateSTARComponent(
  component: keyof STARComponent,
  input: string
): ValidationResult {
  const trimmedInput = input.trim();
  
  // Rule: Minimum length validation
  if (trimmedInput.length < 10) {
    return {
      isValid: false,
      feedback: `Your ${component} needs more detail. Please provide at least 10 characters.`,
      suggestions: [
        `Add more specific details about the ${component}`,
        'Include concrete examples or numbers if possible',
        'Be more descriptive about the context'
      ]
    };
  }

  // Rule: Maximum length validation (prevent overly long responses)
  if (trimmedInput.length > 500) {
    return {
      isValid: false,
      feedback: `Your ${component} is too long. Please keep it concise (under 500 characters).`,
      suggestions: [
        'Focus on the most important details',
        'Remove unnecessary words or repetition',
        'Be more direct and specific'
      ]
    };
  }

  // Component-specific validation rules
  switch (component) {
    case 'situation':
      return validateSituation(trimmedInput);
    case 'task':
      return validateTask(trimmedInput);
    case 'action':
      return validateAction(trimmedInput);
    case 'result':
      return validateResult(trimmedInput);
    default:
      return { isValid: true, feedback: 'Good!', suggestions: [] };
  }
}

/**
 * RULE: Situation validation - should set context
 */
function validateSituation(input: string): ValidationResult {
  const contextWords = ['when', 'during', 'while', 'at', 'in', 'project', 'team', 'company'];
  const hasContext = contextWords.some(word => 
    input.toLowerCase().includes(word.toLowerCase())
  );

  if (!hasContext) {
    return {
      isValid: false,
      feedback: 'Your situation should provide clear context about when and where this happened.',
      suggestions: [
        'Start with "When I was..." or "During my time at..."',
        'Mention the specific project, role, or timeframe',
        'Set the scene so the interviewer understands the context'
      ]
    };
  }

  return { isValid: true, feedback: 'Great context setting!', suggestions: [] };
}

/**
 * RULE: Task validation - should describe responsibility
 */
function validateTask(input: string): ValidationResult {
  const taskWords = ['responsible', 'needed', 'had to', 'required', 'assigned', 'goal', 'objective'];
  const hasTaskLanguage = taskWords.some(word => 
    input.toLowerCase().includes(word.toLowerCase())
  );

  if (!hasTaskLanguage) {
    return {
      isValid: false,
      feedback: 'Your task should clearly describe what you were responsible for or what needed to be done.',
      suggestions: [
        'Use phrases like "I was responsible for..." or "I needed to..."',
        'Describe the specific challenge or goal',
        'Explain what was expected of you'
      ]
    };
  }

  return { isValid: true, feedback: 'Clear task description!', suggestions: [] };
}

/**
 * RULE: Action validation - should use first person and action verbs
 */
function validateAction(input: string): ValidationResult {
  const hasFirstPerson = /\b(I|my|me)\b/i.test(input);
  const actionVerbsFound = findActionVerbs(input);

  if (!hasFirstPerson) {
    return {
      isValid: false,
      feedback: 'Your action should focus on what YOU personally did. Use "I" statements.',
      suggestions: [
        'Start sentences with "I..." to show your personal contribution',
        'Avoid using "we" - focus on your specific actions',
        'Be clear about your individual role'
      ]
    };
  }

  if (actionVerbsFound.length === 0) {
    return {
      isValid: false,
      feedback: 'Your action should include strong action verbs that show what you accomplished.',
      suggestions: [
        'Use action verbs like: created, developed, led, implemented, solved',
        'Be specific about the steps you took',
        'Show initiative and ownership'
      ]
    };
  }

  return { 
    isValid: true, 
    feedback: `Excellent! Found ${actionVerbsFound.length} strong action verb(s).`, 
    suggestions: [] 
  };
}

/**
 * RULE: Result validation - should show measurable outcomes
 */
function validateResult(input: string): ValidationResult {
  const measurementWords = ['%', 'percent', 'increased', 'decreased', 'improved', 'reduced', 'saved', 'earned'];
  const hasMeasurement = measurementWords.some(word => 
    input.toLowerCase().includes(word.toLowerCase())
  ) || /\d+/.test(input); // Contains numbers

  if (!hasMeasurement) {
    return {
      isValid: false,
      feedback: 'Your result should include specific, measurable outcomes when possible.',
      suggestions: [
        'Include numbers, percentages, or metrics if available',
        'Describe the positive impact of your actions',
        'Mention feedback received or recognition earned'
      ]
    };
  }

  return { isValid: true, feedback: 'Great measurable result!', suggestions: [] };
}

/**
 * RULE: Finds action verbs in text using exact string matching
 */
export function findActionVerbs(text: string): string[] {
  const words = text.toLowerCase().split(/\W+/);
  return ACTION_VERBS.filter(verb => words.includes(verb));
}

/**
 * RULE: Finds company value keywords using exact string matching
 */
export function findCompanyKeywords(text: string, company?: string): string[] {
  if (!company || !(company in COMPANY_KEYWORDS)) {
    return [];
  }

  const keywords = COMPANY_KEYWORDS[company as keyof typeof COMPANY_KEYWORDS];
  const lowerText = text.toLowerCase();
  
  return keywords.filter(keyword => 
    lowerText.includes(keyword.toLowerCase())
  );
}

/**
 * RULE: Counts words in text (excludes common stop words for accuracy)
 */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

/**
 * RULE: Calculates conciseness score based on word count
 */
function calculateConciseness(text: string): { score: number; wordCount: number; feedback: string } {
  const wordCount = countWords(text);
  const { optimal, penalties } = SCORING_RULES.conciseness;
  
  let score = 10; // Start with perfect score
  let feedback = '';

  if (wordCount >= optimal.min && wordCount <= optimal.max) {
    feedback = `Perfect length! Your answer is ${wordCount} words, which is in the optimal range.`;
  } else if (wordCount < penalties.tooShort.threshold) {
    score -= penalties.tooShort.penalty;
    feedback = `Your answer is too brief (${wordCount} words). Add more detail to reach ${optimal.min}-${optimal.max} words.`;
  } else if (wordCount > penalties.tooLong.threshold) {
    score -= penalties.tooLong.penalty;
    feedback = `Your answer is too long (${wordCount} words). Try to be more concise, aiming for ${optimal.min}-${optimal.max} words.`;
  } else if (wordCount < optimal.min) {
    score -= 1;
    feedback = `Your answer could use more detail (${wordCount} words). Aim for ${optimal.min}-${optimal.max} words.`;
  } else {
    score -= 1;
    feedback = `Your answer is slightly long (${wordCount} words). Consider condensing to ${optimal.min}-${optimal.max} words.`;
  }

  return { score: Math.max(0, score), wordCount, feedback };
}

/**
 * RULE: Calculates impact score based on action verbs found with clearer feedback
 */
function calculateImpact(text: string): { score: number; actionVerbsFound: string[]; feedback: string } {
  const actionVerbsFound = findActionVerbs(text);
  const count = actionVerbsFound.length;
  const rules = SCORING_RULES.impact;
  
  let score: number;
  let feedback: string;

  if (count >= rules.excellent.threshold) {
    score = rules.excellent.score;
    feedback = `Excellent impact! Found ${count} high-impact action verbs from our list: ${actionVerbsFound.join(', ')}.`;
  } else if (count >= rules.good.threshold) {
    score = rules.good.score;
    feedback = `Good impact! Found ${count} high-impact action verbs from our list: ${actionVerbsFound.join(', ')}. Try adding more strong action verbs to boost your score.`;
  } else if (count >= rules.fair.threshold) {
    score = rules.fair.score;
    feedback = `Fair impact. Found ${count} high-impact action verb from our list: ${actionVerbsFound.join(', ')}. Add more strong action verbs like 'led', 'created', 'implemented' to show greater impact.`;
  } else {
    score = rules.poor.score;
    feedback = `Low impact. No high-impact action verbs found from our predefined list. Use strong verbs like 'developed', 'managed', 'solved', 'improved' to showcase your contributions effectively.`;
  }

  return { score, actionVerbsFound, feedback };
}

/**
 * RULE: Calculates alignment score based on company keywords
 */
function calculateAlignment(text: string, question: Question): { score: number; keywordsFound: string[]; feedback: string } {
  if (!question.company) {
    return {
      score: 8, // Default good score for general questions
      keywordsFound: [],
      feedback: 'This is a general question, so no company-specific alignment scoring applies.'
    };
  }

  const keywordsFound = findCompanyKeywords(text, question.company);
  const count = keywordsFound.length;
  const rules = SCORING_RULES.alignment;
  const companyName = question.company.charAt(0).toUpperCase() + question.company.slice(1);
  
  let score: number;
  let feedback: string;

  if (count >= rules.excellent.threshold) {
    score = rules.excellent.score;
    feedback = `Excellent ${companyName} alignment! Found ${count} value keywords: ${keywordsFound.join(', ')}.`;
  } else if (count >= rules.good.threshold) {
    score = rules.good.score;
    feedback = `Good ${companyName} alignment! Found ${count} value keywords: ${keywordsFound.join(', ')}. Consider adding more.`;
  } else if (count >= rules.fair.threshold) {
    score = rules.fair.score;
    feedback = `Fair ${companyName} alignment. Found ${count} value keyword: ${keywordsFound.join(', ')}. Research ${companyName}'s values and incorporate them.`;
  } else {
    score = rules.poor.score;
    feedback = `Low ${companyName} alignment. No value keywords found. Research ${companyName}'s core values and weave them into your story.`;
  }

  return { score, keywordsFound, feedback };
}

/**
 * RULE: Calculates comprehensive score breakdown for assembled answer
 */
export function calculateScores(assembledAnswer: string, question: Question): ScoreBreakdown {
  const conciseness = calculateConciseness(assembledAnswer);
  const impact = calculateImpact(assembledAnswer);
  const alignment = calculateAlignment(assembledAnswer, question);
  
  const overall = Math.round((conciseness.score + impact.score + alignment.score) / 3 * 10) / 10;

  return {
    conciseness: {
      score: conciseness.score,
      wordCount: conciseness.wordCount,
      optimalRange: SCORING_RULES.conciseness.optimal,
      feedback: conciseness.feedback
    },
    impact: {
      score: impact.score,
      actionVerbsFound: impact.actionVerbsFound,
      totalActionVerbs: impact.actionVerbsFound.length,
      feedback: impact.feedback
    },
    alignment: {
      score: alignment.score,
      keywordsFound: alignment.keywordsFound,
      totalKeywords: alignment.keywordsFound.length,
      feedback: alignment.feedback
    },
    overall
  };
}

/**
 * RULE: Assembles STAR components into a polished final answer
 */
export function assembleSTARAnswer(components: STARComponent): string {
  const { situation, task, action, result } = components;
  
  return `${situation.trim()} ${task.trim()} ${action.trim()} ${result.trim()}`.trim();
}

/**
 * RULE: Determines if user should be offered a retry based on score
 */
export function shouldOfferRetry(overallScore: number, attemptCount: number): boolean {
  return overallScore < SCORING_RULES.retry.threshold && 
         attemptCount < SCORING_RULES.retry.maxAttempts;
}

/**
 * RULE: Detects when users blend STAR components in their responses
 * Logic: Looks for keywords that indicate overlap between components
 */
export function detectSTAROverlap(input: string, currentComponent: keyof STARComponent): {
  hasActionContent: boolean;
  hasResultContent: boolean;
  actionHint?: string;
  resultHint?: string;
} {
  const lowerInput = input.toLowerCase();
  
  // Keywords that indicate action content
  const actionKeywords = ['i created', 'i developed', 'i led', 'i implemented', 'i designed', 'i built', 'i managed', 'i organized', 'i coordinated'];
  const actionIndicators = ['then i', 'so i', 'i decided to', 'i started', 'i began'];
  
  // Keywords that indicate result content
  const resultKeywords = ['resulted in', 'achieved', 'increased', 'decreased', 'improved', 'reduced', 'saved', 'earned', 'completed'];
  const resultIndicators = ['which led to', 'this resulted', 'the outcome was', 'we saw', 'it increased', 'it improved'];
  
  let hasActionContent = false;
  let hasResultContent = false;
  let actionHint: string | undefined;
  let resultHint: string | undefined;
  
  // Check for action content
  for (const keyword of actionKeywords) {
    if (lowerInput.includes(keyword)) {
      hasActionContent = true;
      actionHint = keyword;
      break;
    }
  }
  
  if (!hasActionContent) {
    for (const indicator of actionIndicators) {
      if (lowerInput.includes(indicator)) {
        hasActionContent = true;
        actionHint = indicator;
        break;
      }
    }
  }
  
  // Check for result content
  for (const keyword of resultKeywords) {
    if (lowerInput.includes(keyword)) {
      hasResultContent = true;
      resultHint = keyword;
      break;
    }
  }
  
  if (!hasResultContent) {
    for (const indicator of resultIndicators) {
      if (lowerInput.includes(indicator)) {
        hasResultContent = true;
        resultHint = indicator;
        break;
      }
    }
  }
  
  return {
    hasActionContent,
    hasResultContent,
    actionHint,
    resultHint
  };
}

/**
 * RULE: Generates concrete before/after examples based on user input and scores
 * Logic: Analyzes weak areas and provides specific improvement examples
 */
export function generateProTipExample(
  assembledAnswer: string, 
  scores: ScoreBreakdown, 
  components: STARComponent
): { weakExample: string; strongExample: string; focusArea: string } {
  // Identify the weakest scoring area
  const lowestScore = Math.min(scores.conciseness.score, scores.impact.score, scores.alignment.score);
  
  if (scores.impact.score === lowestScore && scores.impact.score < 7) {
    // Focus on improving action verbs
    const actionText = components.action || "I worked on the project";
    const weakExample = actionText.length > 50 ? actionText.substring(0, 50) + "..." : actionText;
    
    // Generate stronger version with action verbs
    const strongExample = enhanceWithActionVerbs(actionText);
    
    return {
      weakExample,
      strongExample,
      focusArea: "Impact & Action Verbs"
    };
  }
  
  if (scores.conciseness.score === lowestScore && scores.conciseness.score < 7) {
    // Focus on conciseness
    const longSentence = findLongestSentence(assembledAnswer);
    const weakExample = longSentence.length > 60 ? longSentence.substring(0, 60) + "..." : longSentence;
    const strongExample = makeMoreConcise(longSentence);
    
    return {
      weakExample,
      strongExample,
      focusArea: "Conciseness & Clarity"
    };
  }
  
  if (scores.alignment.score === lowestScore && scores.alignment.score < 7) {
    // Focus on company alignment
    const resultText = components.result || "The project was successful";
    const weakExample = resultText.length > 50 ? resultText.substring(0, 50) + "..." : resultText;
    const strongExample = enhanceWithCompanyValues(resultText);
    
    return {
      weakExample,
      strongExample,
      focusArea: "Company Value Alignment"
    };
  }
  
  // Default improvement example
  return {
    weakExample: "I worked on the project and it went well",
    strongExample: "I led the development of a new feature that increased user engagement by 25%",
    focusArea: "Overall Structure & Impact"
  };
}

/**
 * RULE: Enhances text with stronger action verbs
 */
function enhanceWithActionVerbs(text: string): string {
  const improvements = [
    { weak: /worked on/gi, strong: "developed" },
    { weak: /did/gi, strong: "implemented" },
    { weak: /helped/gi, strong: "collaborated to" },
    { weak: /made/gi, strong: "created" },
    { weak: /fixed/gi, strong: "resolved" },
    { weak: /changed/gi, strong: "optimized" }
  ];
  
  let enhanced = text;
  for (const improvement of improvements) {
    enhanced = enhanced.replace(improvement.weak, improvement.strong);
  }
  
  // If no improvements made, add a strong action verb at the start
  if (enhanced === text && !enhanced.toLowerCase().startsWith('i ')) {
    enhanced = `I spearheaded ${enhanced.toLowerCase()}`;
  }
  
  return enhanced;
}

/**
 * RULE: Makes text more concise by removing redundancy
 */
function makeMoreConcise(text: string): string {
  const redundantPhrases = [
    /in order to/gi,
    /due to the fact that/gi,
    /at this point in time/gi,
    /it is important to note that/gi,
    /I would like to mention that/gi
  ];
  
  let concise = text;
  redundantPhrases.forEach(phrase => {
    concise = concise.replace(phrase, match => {
      if (match.toLowerCase().includes('in order to')) return 'to';
      if (match.toLowerCase().includes('due to the fact that')) return 'because';
      if (match.toLowerCase().includes('at this point in time')) return 'now';
      return '';
    });
  });
  
  // Remove excessive words
  concise = concise.replace(/\s+/g, ' ').trim();
  
  return concise;
}

/**
 * RULE: Enhances text with company value keywords
 */
function enhanceWithCompanyValues(text: string): string {
  const valueEnhancements = [
    "which improved user experience and drove measurable business impact",
    "resulting in enhanced team collaboration and customer satisfaction",
    "leading to innovative solutions that scaled across the organization",
    "creating data-driven improvements that benefited thousands of users"
  ];
  
  const randomEnhancement = valueEnhancements[Math.floor(Math.random() * valueEnhancements.length)];
  
  if (text.endsWith('.')) {
    return text.slice(0, -1) + ', ' + randomEnhancement + '.';
  }
  
  return text + ', ' + randomEnhancement;
}

/**
 * RULE: Finds the longest sentence in text for conciseness examples
 */
function findLongestSentence(text: string): string {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  return sentences.reduce((longest, current) => 
    current.length > longest.length ? current : longest, 
    sentences[0] || text
  ).trim();
}

/**
 * RULE: Generates key takeaways based on scores
 */
export function generateKeyTakeaways(scores: ScoreBreakdown): string[] {
  const takeaways: string[] = [];
  
  if (scores.impact.score < 7) {
    takeaways.push("🎯 Use stronger action verbs to showcase your impact");
  }
  
  if (scores.conciseness.score < 7) {
    takeaways.push("✂️ Keep your answer focused and concise (100-180 words)");
  }
  
  if (scores.alignment.score < 7) {
    takeaways.push("🎪 Incorporate company values and relevant keywords");
  }
  
  if (scores.overall >= 8) {
    takeaways.push("🌟 Excellent work! You've mastered the STAR structure");
  } else if (scores.overall >= 6) {
    takeaways.push("👍 Good foundation! Focus on the areas above for improvement");
  }
  
  return takeaways.slice(0, 2); // Limit to top 2 takeaways
}

/**
 * RULE: Extracts key context from user input for dynamic prompts
 * Logic: Identifies important nouns, teams, processes, or systems mentioned
 */
export function extractKeyContext(input: string): string | null {
  const lowerInput = input.toLowerCase();
  
  // Look for team/department mentions
  const teamPatterns = [
    /(\w+\s+team)/gi,
    /(\w+\s+department)/gi,
    /(customer\s+support)/gi,
    /(engineering\s+team)/gi,
    /(marketing\s+team)/gi,
    /(sales\s+team)/gi,
    /(development\s+team)/gi,
    /(product\s+team)/gi
  ];
  
  for (const pattern of teamPatterns) {
    const match = input.match(pattern);
    if (match) {
      return match[0].trim();
    }
  }
  
  // Look for process/system mentions
  const processPatterns = [
    /(\w+\s+process)/gi,
    /(\w+\s+system)/gi,
    /(manual\s+process)/gi,
    /(automated\s+system)/gi,
    /(legacy\s+system)/gi,
    /(new\s+feature)/gi,
    /(web\s+application)/gi,
    /(mobile\s+app)/gi
  ];
  
  for (const pattern of processPatterns) {
    const match = input.match(pattern);
    if (match) {
      return match[0].trim();
    }
  }
  
  // Look for project/initiative mentions
  const projectPatterns = [
    /(\w+\s+project)/gi,
    /(\w+\s+initiative)/gi,
    /(website\s+redesign)/gi,
    /(database\s+migration)/gi,
    /(performance\s+optimization)/gi,
    /(user\s+interface)/gi
  ];
  
  for (const pattern of projectPatterns) {
    const match = input.match(pattern);
    if (match) {
      return match[0].trim();
    }
  }
  
  // Look for technology/tool mentions
  const techPatterns = [
    /(react|angular|vue)/gi,
    /(python|javascript|java)/gi,
    /(aws|azure|gcp)/gi,
    /(docker|kubernetes)/gi,
    /(api|database|server)/gi
  ];
  
  for (const pattern of techPatterns) {
    const match = input.match(pattern);
    if (match) {
      return match[0].toLowerCase();
    }
  }
  
  return null;
}

/**
 * RULE: Creates dynamic STAR component prompts with context from previous answer
 */
export function createDynamicSTARPrompt(
  component: keyof STARComponent, 
  previousInput?: string
): string {
  const context = previousInput ? extractKeyContext(previousInput) : null;
  
  const basePrompts = {
    situation: {
      default: "Perfect! Now let's define your task.\n\n**What was your specific Task or responsibility?** Describe what you needed to accomplish or what challenge you were facing.",
      withContext: (ctx: string) => `Great context about ${ctx}! Now let's define your task.\n\n**What was your specific Task or responsibility?** What did you need to accomplish with ${ctx}?`
    },
    task: {
      default: "Excellent! Now for the most important part.\n\n**What specific Actions did you personally take?** Focus on what YOU did, using strong action verbs like 'developed', 'led', 'created', or 'implemented'.",
      withContext: (ctx: string) => `Understood - your task with ${ctx}. Now for the most important part.\n\n**What specific Actions did you personally take?** Focus on what YOU did to address the ${ctx} challenge.`
    },
    action: {
      default: "Great work! Finally, let's talk about the impact.\n\n**What was the Result of your actions?** Include measurable outcomes, feedback received, or positive changes that occurred.",
      withContext: (ctx: string) => `Excellent actions taken! Now let's see the impact.\n\n**What was the Result of your actions?** How did your work improve ${ctx} or benefit the organization?`
    },
    result: {
      default: "Perfect! You've completed all STAR components.",
      withContext: () => "Perfect! You've completed all STAR components."
    }
  };
  
  if (context && basePrompts[component].withContext) {
    return basePrompts[component].withContext(context);
  }
  
  return basePrompts[component].default;
}

/**
 * RULE: Generates progress indicators based on attempt count and scores
 */
export function generateProgressIndicator(attemptCount: number, currentScore: number, previousScore?: number): string {
  if (attemptCount === 1) {
    return "🚀 **First Attempt** - Great start! Every expert was once a beginner.";
  }
  
  if (previousScore && currentScore > previousScore) {
    const improvement = (currentScore - previousScore).toFixed(1);
    return `📈 **Improvement Detected!** You've increased your score by ${improvement} points. Keep it up!`;
  }
  
  if (attemptCount === 2) {
    return "🔄 **Second Attempt** - You're refining your skills with each try!";
  }
  
  return `💪 **Attempt ${attemptCount}** - Persistence is key to mastery!`;
}