import { Question } from "@/types/star";

/**
 * ENHANCED QUESTION DATABASE WITH LOGICAL PROGRESSION
 * 
 * Structure:
 * - FOUNDATIONAL (Easy): Basic behavioral skills, clear scenarios
 * - INTERMEDIATE (Medium): Complex situations, multiple stakeholders
 * - ADVANCED (Hard): Strategic thinking, leadership, innovation
 * 
 * Each category builds upon previous skills while introducing new challenges
 */

/**
 * FOUNDATIONAL QUESTIONS - Building Core Competencies
 * Focus: Basic behavioral skills, straightforward scenarios, clear outcomes
 */
export const FOUNDATIONAL_QUESTIONS: Question[] = [
  {
    id: "found_001",
    text: "Tell me about a time when you had to learn a new skill or technology for a project.",
    category: "general",
    keywords: ["learning", "adaptability", "skill development", "growth mindset", "curiosity", "self-directed learning", "research", "practice", "improvement", "knowledge acquisition"],
    difficulty: "easy"
  },
  {
    id: "found_002", 
    text: "Describe a situation where you had to meet a challenging deadline.",
    category: "general",
    keywords: ["time management", "prioritization", "deadline pressure", "planning", "organization", "efficiency", "focus", "productivity", "delivery", "commitment"],
    difficulty: "easy"
  },
  {
    id: "found_003",
    text: "Give me an example of when you helped a colleague or teammate.",
    category: "general", 
    keywords: ["collaboration", "teamwork", "support", "mentoring", "knowledge sharing", "empathy", "assistance", "cooperation", "relationship building", "generosity"],
    difficulty: "easy"
  },
  {
    id: "found_004",
    text: "Tell me about a time when you received constructive feedback and how you responded.",
    category: "general",
    keywords: ["feedback", "growth mindset", "self-improvement", "receptiveness", "learning", "adaptation", "professional development", "humility", "reflection", "action"],
    difficulty: "easy"
  },
  {
    id: "found_005",
    text: "Describe a project where you had to pay attention to detail.",
    category: "general",
    keywords: ["attention to detail", "accuracy", "quality", "thoroughness", "precision", "careful analysis", "error prevention", "standards", "excellence", "diligence"],
    difficulty: "easy"
  },
  {
    id: "found_006",
    text: "Give me an example of when you had to communicate complex information clearly.",
    category: "general",
    keywords: ["communication", "clarity", "simplification", "audience awareness", "explanation", "presentation", "understanding", "effective messaging", "translation", "accessibility"],
    difficulty: "easy"
  }
];

/**
 * INTERMEDIATE QUESTIONS - Developing Advanced Skills
 * Focus: Complex scenarios, multiple stakeholders, competing priorities
 */
export const INTERMEDIATE_QUESTIONS: Question[] = [
  {
    id: "inter_001",
    text: "Tell me about a time when you had to work with a difficult team member to achieve a common goal.",
    category: "general",
    keywords: ["conflict resolution", "diplomacy", "patience", "communication", "teamwork", "compromise", "understanding", "mediation", "professional relationships", "goal alignment"],
    difficulty: "medium"
  },
  {
    id: "inter_002",
    text: "Describe a situation where you had to make a decision with incomplete information.",
    category: "general",
    keywords: ["decision making", "uncertainty", "risk assessment", "judgment", "analysis", "intuition", "calculated risks", "problem-solving", "critical thinking", "confidence"],
    difficulty: "medium"
  },
  {
    id: "inter_003",
    text: "Give me an example of when you had to persuade stakeholders to support your idea.",
    category: "general",
    keywords: ["persuasion", "influence", "stakeholder management", "presentation", "reasoning", "negotiation", "buy-in", "consensus building", "communication", "conviction"],
    difficulty: "medium"
  },
  {
    id: "inter_004",
    text: "Tell me about a time when you made a significant mistake and how you handled it.",
    category: "general",
    keywords: ["accountability", "responsibility", "error recovery", "learning", "transparency", "problem-solving", "damage control", "improvement", "honesty", "resilience"],
    difficulty: "medium"
  },
  {
    id: "inter_005",
    text: "Describe a project where you had to balance competing priorities and resources.",
    category: "general",
    keywords: ["prioritization", "resource management", "trade-offs", "strategic thinking", "planning", "optimization", "efficiency", "decision making", "balance", "stakeholder management"],
    difficulty: "medium"
  },
  {
    id: "inter_006",
    text: "Give me an example of when you had to adapt your approach mid-project due to changing requirements.",
    category: "general",
    keywords: ["adaptability", "flexibility", "change management", "agility", "problem-solving", "resilience", "pivot", "adjustment", "responsiveness", "innovation"],
    difficulty: "medium"
  },
  {
    id: "inter_007",
    text: "Tell me about a time when you had to work under significant pressure or stress.",
    category: "general",
    keywords: ["pressure management", "stress resilience", "composure", "performance under pressure", "focus", "calm decision making", "prioritization", "efficiency", "mental toughness", "delivery"],
    difficulty: "medium"
  },
  {
    id: "inter_008",
    text: "Describe a situation where you had to coordinate work across multiple teams or departments.",
    category: "general",
    keywords: ["cross-functional collaboration", "coordination", "project management", "communication", "alignment", "integration", "stakeholder management", "organization", "leadership", "facilitation"],
    difficulty: "medium"
  }
];

/**
 * ADVANCED QUESTIONS - Leadership and Strategic Thinking
 * Focus: Innovation, leadership, strategic impact, complex problem-solving
 */
export const ADVANCED_QUESTIONS: Question[] = [
  {
    id: "adv_001",
    text: "Tell me about a time when you identified and solved a systemic problem that others hadn't noticed.",
    category: "general",
    keywords: ["systems thinking", "problem identification", "root cause analysis", "innovation", "proactive thinking", "strategic insight", "pattern recognition", "improvement", "initiative", "impact"],
    difficulty: "hard"
  },
  {
    id: "adv_002",
    text: "Describe a situation where you had to lead a team through a significant change or transformation.",
    category: "general",
    keywords: ["change leadership", "transformation", "vision", "communication", "team motivation", "change management", "resistance handling", "strategic thinking", "influence", "execution"],
    difficulty: "hard"
  },
  {
    id: "adv_003",
    text: "Give me an example of when you challenged conventional thinking to achieve better results.",
    category: "general",
    keywords: ["innovation", "creative thinking", "challenging status quo", "breakthrough solutions", "unconventional approaches", "risk-taking", "disruption", "improvement", "bold thinking", "transformation"],
    difficulty: "hard"
  },
  {
    id: "adv_004",
    text: "Tell me about a time when you had to make a difficult decision that affected multiple stakeholders.",
    category: "general",
    keywords: ["complex decision making", "stakeholder impact", "ethical considerations", "trade-offs", "leadership", "responsibility", "strategic thinking", "communication", "consequences", "judgment"],
    difficulty: "hard"
  },
  {
    id: "adv_005",
    text: "Describe a project where you had to innovate with limited resources or constraints.",
    category: "general",
    keywords: ["resourcefulness", "innovation under constraints", "creative problem-solving", "optimization", "efficiency", "ingenuity", "strategic thinking", "maximizing impact", "clever solutions", "breakthrough thinking"],
    difficulty: "hard"
  },
  {
    id: "adv_006",
    text: "Give me an example of when you built something from scratch that had significant impact.",
    category: "general",
    keywords: ["building from ground up", "creation", "vision", "execution", "impact", "innovation", "leadership", "strategic thinking", "project management", "transformation"],
    difficulty: "hard"
  }
];

/**
 * GOOGLE-SPECIFIC QUESTIONS - Enhanced with Progression
 * Focus: Innovation, scale, user impact, data-driven decisions
 */
export const GOOGLE_QUESTIONS: Question[] = [
  // Foundational Google Questions
  {
    id: "goog_found_001",
    text: "Tell me about a time when you used data to improve a process or make a decision.",
    category: "company-specific",
    company: "google",
    keywords: ["data-driven", "analytics", "metrics", "evidence-based decisions", "measurement", "insights", "quantitative analysis", "optimization", "performance tracking", "results"],
    difficulty: "easy"
  },
  {
    id: "goog_found_002",
    text: "Describe a situation where you focused on improving user experience.",
    category: "company-specific",
    company: "google",
    keywords: ["user-centric", "user experience", "customer focus", "usability", "user feedback", "empathy", "user research", "improvement", "satisfaction", "user needs"],
    difficulty: "easy"
  },
  
  // Intermediate Google Questions
  {
    id: "goog_inter_001",
    text: "Give me an example of when you had to scale a solution to handle significantly more users or data.",
    category: "company-specific",
    company: "google",
    keywords: ["scalability", "performance optimization", "systems thinking", "infrastructure", "efficiency", "growth handling", "architecture", "automation", "capacity planning", "global scale"],
    difficulty: "medium"
  },
  {
    id: "goog_inter_002",
    text: "Tell me about a time when you collaborated across multiple teams to launch a product or feature.",
    category: "company-specific",
    company: "google",
    keywords: ["cross-functional collaboration", "product launch", "coordination", "teamwork", "integration", "stakeholder management", "communication", "alignment", "execution", "delivery"],
    difficulty: "medium"
  },
  {
    id: "goog_inter_003",
    text: "Describe a project where you had to balance technical excellence with speed of delivery.",
    category: "company-specific",
    company: "google",
    keywords: ["technical excellence", "speed", "quality vs velocity", "engineering trade-offs", "optimization", "efficiency", "best practices", "delivery", "balance", "pragmatism"],
    difficulty: "medium"
  },
  
  // Advanced Google Questions
  {
    id: "goog_adv_001",
    text: "Tell me about a time when you innovated to solve a problem that impacted millions of users.",
    category: "company-specific",
    company: "google",
    keywords: ["innovation", "massive scale impact", "user impact", "creative solutions", "breakthrough thinking", "global reach", "transformative solutions", "user empowerment", "technology advancement", "world-changing"],
    difficulty: "hard"
  },
  {
    id: "goog_adv_002",
    text: "Describe a situation where you challenged existing systems or processes to achieve 10x improvement.",
    category: "company-specific",
    company: "google",
    keywords: ["10x thinking", "moonshot", "radical improvement", "systems transformation", "breakthrough innovation", "paradigm shift", "bold thinking", "exponential growth", "revolutionary change", "ambitious goals"],
    difficulty: "hard"
  },
  {
    id: "goog_adv_003",
    text: "Give me an example of when you used machine learning or AI to solve a complex problem.",
    category: "company-specific",
    company: "google",
    keywords: ["machine learning", "artificial intelligence", "complex problem solving", "algorithmic thinking", "data science", "automation", "intelligent systems", "predictive analytics", "pattern recognition", "technological innovation"],
    difficulty: "hard"
  }
];

/**
 * ATLASSIAN-SPECIFIC QUESTIONS - Enhanced with Progression
 * Focus: Team collaboration, transparency, customer obsession, continuous improvement
 */
export const ATLASSIAN_QUESTIONS: Question[] = [
  // Foundational Atlassian Questions
  {
    id: "atl_found_001",
    text: "Tell me about a time when you helped improve team communication or collaboration.",
    category: "company-specific",
    company: "atlassian",
    keywords: ["team collaboration", "communication improvement", "teamwork", "facilitation", "transparency", "information sharing", "coordination", "team dynamics", "effectiveness", "productivity"],
    difficulty: "easy"
  },
  {
    id: "atl_found_002",
    text: "Describe a situation where you were transparent about a challenge or setback.",
    category: "company-specific",
    company: "atlassian",
    keywords: ["transparency", "honesty", "openness", "vulnerability", "authentic communication", "trust building", "accountability", "no bullshit", "straightforward", "genuine"],
    difficulty: "easy"
  },
  
  // Intermediate Atlassian Questions
  {
    id: "atl_inter_001",
    text: "Give me an example of when you went above and beyond to solve a customer problem.",
    category: "company-specific",
    company: "atlassian",
    keywords: ["customer obsession", "customer success", "extra mile", "problem-solving", "customer satisfaction", "service excellence", "empathy", "dedication", "customer advocacy", "value delivery"],
    difficulty: "medium"
  },
  {
    id: "atl_inter_002",
    text: "Tell me about a time when you implemented a process improvement that benefited your team.",
    category: "company-specific",
    company: "atlassian",
    keywords: ["continuous improvement", "process optimization", "team efficiency", "workflow improvement", "agile practices", "iteration", "kaizen", "productivity enhancement", "systematic improvement", "team empowerment"],
    difficulty: "medium"
  },
  {
    id: "atl_inter_003",
    text: "Describe a project where you had to balance individual goals with team success.",
    category: "company-specific",
    company: "atlassian",
    keywords: ["team first", "collective success", "collaboration over competition", "team player", "shared goals", "mutual support", "team dynamics", "win-win thinking", "team cohesion", "unified objectives"],
    difficulty: "medium"
  },
  
  // Advanced Atlassian Questions
  {
    id: "atl_adv_001",
    text: "Tell me about a time when you transformed how a team worked together to achieve better outcomes.",
    category: "company-specific",
    company: "atlassian",
    keywords: ["team transformation", "culture change", "collaboration enhancement", "team effectiveness", "organizational improvement", "change leadership", "team development", "performance improvement", "team evolution", "systematic change"],
    difficulty: "hard"
  },
  {
    id: "atl_adv_002",
    text: "Describe a situation where you built tools or processes that empowered other teams.",
    category: "company-specific",
    company: "atlassian",
    keywords: ["team empowerment", "tool building", "process creation", "enabling others", "productivity tools", "team enablement", "systematic solutions", "scalable improvements", "team productivity", "collaborative tools"],
    difficulty: "hard"
  },
  {
    id: "atl_adv_003",
    text: "Give me an example of when you fostered a culture of openness and continuous learning in your team.",
    category: "company-specific",
    company: "atlassian",
    keywords: ["culture building", "psychological safety", "learning culture", "open communication", "continuous improvement", "team development", "knowledge sharing", "growth mindset", "team learning", "cultural transformation"],
    difficulty: "hard"
  }
];

/**
 * CANVA-SPECIFIC QUESTIONS - Enhanced with Progression
 * Focus: Accessibility, creativity, user empowerment, design thinking
 */
export const CANVA_QUESTIONS: Question[] = [
  // Foundational Canva Questions
  {
    id: "canv_found_001",
    text: "Tell me about a time when you made something complex more accessible or user-friendly.",
    category: "company-specific",
    company: "canva",
    keywords: ["accessibility", "user-friendly design", "simplification", "democratization", "ease of use", "intuitive design", "user empowerment", "inclusive design", "usability", "clear communication"],
    difficulty: "easy"
  },
  {
    id: "canv_found_002",
    text: "Describe a situation where you used creativity to solve a practical problem.",
    category: "company-specific",
    company: "canva",
    keywords: ["creativity", "creative problem-solving", "innovative solutions", "design thinking", "artistic approach", "visual solutions", "imaginative thinking", "creative process", "original ideas", "aesthetic solutions"],
    difficulty: "easy"
  },
  
  // Intermediate Canva Questions
  {
    id: "canv_inter_001",
    text: "Give me an example of when you empowered others to create or achieve something they couldn't before.",
    category: "company-specific",
    company: "canva",
    keywords: ["user empowerment", "enabling creativity", "democratizing design", "capability building", "tool creation", "skill development", "accessibility", "empowering others", "creative enablement", "user success"],
    difficulty: "medium"
  },
  {
    id: "canv_inter_002",
    text: "Tell me about a time when you had to balance creative vision with technical constraints.",
    category: "company-specific",
    company: "canva",
    keywords: ["creative constraints", "technical limitations", "design feasibility", "creative problem-solving", "innovation within limits", "practical creativity", "resource optimization", "creative efficiency", "balanced solutions", "pragmatic design"],
    difficulty: "medium"
  },
  {
    id: "canv_inter_003",
    text: "Describe a project where you focused on creating an inclusive and diverse experience.",
    category: "company-specific",
    company: "canva",
    keywords: ["inclusivity", "diversity", "accessible design", "universal design", "cultural sensitivity", "inclusive experiences", "diverse perspectives", "equitable access", "representation", "global accessibility"],
    difficulty: "medium"
  },
  
  // Advanced Canva Questions
  {
    id: "canv_adv_001",
    text: "Tell me about a time when you created a solution that democratized access to design or creativity.",
    category: "company-specific",
    company: "canva",
    keywords: ["democratization", "design accessibility", "creative empowerment", "barrier removal", "universal access", "design for everyone", "creative tools", "empowerment at scale", "inclusive creativity", "design equality"],
    difficulty: "hard"
  },
  {
    id: "canv_adv_002",
    text: "Describe a situation where you built something that had significant positive impact on people's creative expression.",
    category: "company-specific",
    company: "canva",
    keywords: ["creative impact", "user empowerment", "creative expression", "meaningful impact", "transformative tools", "creative enablement", "artistic empowerment", "design impact", "creative transformation", "user creativity"],
    difficulty: "hard"
  },
  {
    id: "canv_adv_003",
    text: "Give me an example of when you innovated to make design more intuitive and accessible at scale.",
    category: "company-specific",
    company: "canva",
    keywords: ["design innovation", "intuitive interfaces", "scalable accessibility", "user experience innovation", "design systems", "accessible technology", "intuitive design", "mass accessibility", "design democratization", "scalable creativity"],
    difficulty: "hard"
  }
];

/**
 * CONSOLIDATED QUESTION ARRAYS FOR BACKWARD COMPATIBILITY
 */
export const GENERAL_QUESTIONS: Question[] = [
  ...FOUNDATIONAL_QUESTIONS,
  ...INTERMEDIATE_QUESTIONS,
  ...ADVANCED_QUESTIONS
];

/**
 * ENHANCED COMPANY VALUES WITH PROGRESSION INDICATORS
 */
export const COMPANY_VALUES = {
  google: {
    core_values: ["innovation", "user focus", "scale", "data-driven", "boldness", "collaboration", "excellence", "impact"],
    culture_keywords: ["10x thinking", "moonshot", "user-centric", "global scale", "experimentation", "metrics", "OKRs", "cross-functional"],
    technical_keywords: ["scalability", "performance", "automation", "machine learning", "cloud", "infrastructure", "optimization"],
    progression_themes: {
      foundational: ["data usage", "user focus", "collaboration"],
      intermediate: ["scalability", "cross-team work", "technical excellence"],
      advanced: ["innovation", "10x thinking", "global impact"]
    }
  },
  atlassian: {
    core_values: ["open company no bullshit", "build with heart and balance", "don't #@!% the customer", "play as a team", "be the change you seek"],
    culture_keywords: ["transparency", "authenticity", "customer obsession", "teamwork", "continuous improvement", "agile", "collaboration"],
    technical_keywords: ["agile development", "DevOps", "team collaboration", "productivity tools", "workflow optimization", "integration"],
    progression_themes: {
      foundational: ["transparency", "team collaboration", "customer focus"],
      intermediate: ["process improvement", "team effectiveness", "customer success"],
      advanced: ["team transformation", "culture building", "systematic change"]
    }
  },
  canva: {
    core_values: ["good human", "set the bar high", "steps not leaps", "empowerment", "simplicity", "accessibility"],
    culture_keywords: ["democratization", "user empowerment", "design thinking", "creativity", "accessibility", "inclusive design"],
    technical_keywords: ["design tools", "user experience", "visual design", "creative technology", "accessibility", "intuitive interfaces"],
    progression_themes: {
      foundational: ["accessibility", "creativity", "user-friendly design"],
      intermediate: ["user empowerment", "inclusive design", "creative constraints"],
      advanced: ["democratization", "creative impact", "design innovation"]
    }
  }
} as const;

/**
 * ENHANCED UTILITY FUNCTIONS FOR QUESTION MANAGEMENT
 */

// Get all questions by category
export const getQuestionsByCategory = (category: "general" | "company-specific"): Question[] => {
  if (category === "general") {
    return GENERAL_QUESTIONS;
  }
  return [...GOOGLE_QUESTIONS, ...ATLASSIAN_QUESTIONS, ...CANVA_QUESTIONS];
};

// Get questions by specific company
export const getQuestionsByCompany = (company: "google" | "atlassian" | "canva"): Question[] => {
  switch (company) {
    case "google":
      return GOOGLE_QUESTIONS;
    case "atlassian":
      return ATLASSIAN_QUESTIONS;
    case "canva":
      return CANVA_QUESTIONS;
    default:
      return [];
  }
};

// Get questions by difficulty level
export const getQuestionsByDifficulty = (difficulty: "easy" | "medium" | "hard"): Question[] => {
  const allQuestions = [...GENERAL_QUESTIONS, ...GOOGLE_QUESTIONS, ...ATLASSIAN_QUESTIONS, ...CANVA_QUESTIONS];
  return allQuestions.filter(q => q.difficulty === difficulty);
};

// Get questions by progression level
export const getQuestionsByProgression = (level: "foundational" | "intermediate" | "advanced"): Question[] => {
  switch (level) {
    case "foundational":
      return FOUNDATIONAL_QUESTIONS;
    case "intermediate":
      return INTERMEDIATE_QUESTIONS;
    case "advanced":
      return ADVANCED_QUESTIONS;
    default:
      return [];
  }
};

// Get company questions by progression level
export const getCompanyQuestionsByProgression = (
  company: "google" | "atlassian" | "canva", 
  level: "foundational" | "intermediate" | "advanced"
): Question[] => {
  const companyQuestions = getQuestionsByCompany(company);
  const levelMap = {
    foundational: "easy",
    intermediate: "medium", 
    advanced: "hard"
  };
  return companyQuestions.filter(q => q.difficulty === levelMap[level]);
};

// Get a specific question by ID
export const getQuestionById = (id: string): Question | undefined => {
  const allQuestions = [...GENERAL_QUESTIONS, ...GOOGLE_QUESTIONS, ...ATLASSIAN_QUESTIONS, ...CANVA_QUESTIONS];
  return allQuestions.find(q => q.id === id);
};

// Get random question with progression awareness
export const getRandomQuestion = (
  category?: "general" | "company-specific", 
  company?: "google" | "atlassian" | "canva",
  difficulty?: "easy" | "medium" | "hard"
): Question => {
  let questions: Question[];
  
  if (category === "general") {
    questions = GENERAL_QUESTIONS;
  } else if (category === "company-specific" && company) {
    questions = getQuestionsByCompany(company);
  } else {
    questions = [...GENERAL_QUESTIONS, ...GOOGLE_QUESTIONS, ...ATLASSIAN_QUESTIONS, ...CANVA_QUESTIONS];
  }
  
  // Filter by difficulty if specified
  if (difficulty) {
    questions = questions.filter(q => q.difficulty === difficulty);
  }
  
  const randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
};

// Get progressive question sequence for learning path
export const getProgressiveQuestionSequence = (
  company?: "google" | "atlassian" | "canva"
): Question[] => {
  const sequence: Question[] = [];
  
  if (company) {
    // Company-specific progressive sequence
    const foundational = getCompanyQuestionsByProgression(company, "foundational");
    const intermediate = getCompanyQuestionsByProgression(company, "intermediate");
    const advanced = getCompanyQuestionsByProgression(company, "advanced");
    
    sequence.push(
      foundational[0] || getRandomQuestion("company-specific", company, "easy"),
      intermediate[0] || getRandomQuestion("company-specific", company, "medium"),
      advanced[0] || getRandomQuestion("company-specific", company, "hard")
    );
  } else {
    // General progressive sequence
    sequence.push(
      FOUNDATIONAL_QUESTIONS[0],
      INTERMEDIATE_QUESTIONS[0], 
      ADVANCED_QUESTIONS[0]
    );
  }
  
  return sequence.filter(Boolean);
};

// Get company values for alignment scoring
export const getCompanyValues = (company: "google" | "atlassian" | "canva") => {
  return COMPANY_VALUES[company];
};

// Get all available companies
export const getAvailableCompanies = (): Array<"google" | "atlassian" | "canva"> => {
  return ["google", "atlassian", "canva"];
};

// Get question statistics
export const getQuestionStatistics = () => {
  const allQuestions = [...GENERAL_QUESTIONS, ...GOOGLE_QUESTIONS, ...ATLASSIAN_QUESTIONS, ...CANVA_QUESTIONS];
  
  return {
    total: allQuestions.length,
    general: GENERAL_QUESTIONS.length,
    companySpecific: GOOGLE_QUESTIONS.length + ATLASSIAN_QUESTIONS.length + CANVA_QUESTIONS.length,
    byDifficulty: {
      easy: allQuestions.filter(q => q.difficulty === "easy").length,
      medium: allQuestions.filter(q => q.difficulty === "medium").length,
      hard: allQuestions.filter(q => q.difficulty === "hard").length
    },
    byCompany: {
      google: GOOGLE_QUESTIONS.length,
      atlassian: ATLASSIAN_QUESTIONS.length,
      canva: CANVA_QUESTIONS.length
    },
    byProgression: {
      foundational: FOUNDATIONAL_QUESTIONS.length,
      intermediate: INTERMEDIATE_QUESTIONS.length,
      advanced: ADVANCED_QUESTIONS.length
    }
  };
};

// Validate question structure
export const validateQuestionStructure = (): { isValid: boolean; issues: string[] } => {
  const allQuestions = [...GENERAL_QUESTIONS, ...GOOGLE_QUESTIONS, ...ATLASSIAN_QUESTIONS, ...CANVA_QUESTIONS];
  const issues: string[] = [];
  const seenIds = new Set<string>();
  
  for (const question of allQuestions) {
    // Check for duplicate IDs
    if (seenIds.has(question.id)) {
      issues.push(`Duplicate question ID: ${question.id}`);
    }
    seenIds.add(question.id);
    
    // Check required fields
    if (!question.text || question.text.trim().length === 0) {
      issues.push(`Question ${question.id} has empty text`);
    }
    
    if (!question.keywords || question.keywords.length === 0) {
      issues.push(`Question ${question.id} has no keywords`);
    }
    
    // Check company-specific questions have company field
    if (question.category === "company-specific" && !question.company) {
      issues.push(`Company-specific question ${question.id} missing company field`);
    }
  }
  
  return {
    isValid: issues.length === 0,
    issues
  };
};