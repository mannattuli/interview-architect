/**
 * Company Briefing Component - Rule-Based Company Information System
 * 
 * This component provides comprehensive briefings about company values, culture, and expectations
 * to help users understand what interviewers are looking for in their STAR method answers.
 * 
 * RULE: All information is factual and based on publicly available company values and culture guides.
 * RULE: Briefings focus on behavioral competencies and cultural alignment, not technical skills.
 */

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Building2, 
  Users, 
  Target, 
  Lightbulb, 
  Heart, 
  Zap,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { COMPANY_VALUES } from '@/data/questions';

interface CompanyBriefingProps {
  company: 'google' | 'atlassian' | 'canva';
  onStartPractice: () => void;
  onBack: () => void;
}

/**
 * RULE: Company briefing data structure
 * Contains comprehensive information about each company's culture and expectations
 */
const COMPANY_BRIEFINGS = {
  google: {
    name: "Google",
    tagline: "Organize the world's information and make it universally accessible and useful",
    description: "Google values innovation, user focus, and technical excellence. They look for candidates who can think at scale, make data-driven decisions, and collaborate effectively across diverse teams.",
    
    coreValues: [
      {
        title: "Focus on the user",
        description: "Everything starts with understanding user needs and creating helpful experiences",
        icon: <Target className="h-5 w-5" />
      },
      {
        title: "Think 10x, not 10%",
        description: "Pursue bold, innovative solutions that can have massive global impact",
        icon: <Lightbulb className="h-5 w-5" />
      },
      {
        title: "Data-driven decisions",
        description: "Use metrics, experimentation, and evidence to guide choices and measure success",
        icon: <CheckCircle className="h-5 w-5" />
      },
      {
        title: "Collaboration at scale",
        description: "Work effectively across teams, time zones, and cultures to achieve global impact",
        icon: <Users className="h-5 w-5" />
      }
    ],
    
    interviewFocus: [
      "Innovation and creative problem-solving",
      "Scalability and systems thinking", 
      "Data-driven decision making",
      "User-centric approach to solutions",
      "Cross-functional collaboration",
      "Global impact and reach"
    ],
    
    starTips: [
      "Emphasize the scale and impact of your solutions",
      "Include specific metrics and data points in your results",
      "Show how you considered user needs in your approach",
      "Demonstrate collaboration across diverse teams or stakeholders",
      "Highlight innovative or creative aspects of your solution"
    ],
    
    keywordHints: [...COMPANY_VALUES.google.core_values, ...COMPANY_VALUES.google.culture_keywords],
    
    color: "bg-blue-50 border-blue-200",
    accentColor: "text-blue-600"
  },
  
  atlassian: {
    name: "Atlassian", 
    tagline: "Unleash the potential of every team",
    description: "Atlassian champions teamwork, transparency, and customer obsession. They value authenticity, continuous improvement, and creating positive change in how teams work together.",
    
    coreValues: [
      {
        title: "Open company, no bullshit",
        description: "Be transparent, authentic, and honest in all interactions and decisions",
        icon: <Heart className="h-5 w-5" />
      },
      {
        title: "Play, as a team",
        description: "Collaborate effectively, support teammates, and achieve collective success",
        icon: <Users className="h-5 w-5" />
      },
      {
        title: "Don't #@!% the customer",
        description: "Put customer needs first and deliver exceptional value and service",
        icon: <Target className="h-5 w-5" />
      },
      {
        title: "Be the change you seek",
        description: "Take initiative to create positive change and continuous improvement",
        icon: <Zap className="h-5 w-5" />
      }
    ],
    
    interviewFocus: [
      "Teamwork and collaboration effectiveness",
      "Transparency and authentic communication",
      "Customer-centric thinking and service",
      "Continuous improvement and agile mindset",
      "Taking initiative for positive change",
      "Building trust and psychological safety"
    ],
    
    starTips: [
      "Show how you improved team dynamics or effectiveness",
      "Demonstrate transparency and honest communication, even about failures",
      "Highlight customer impact and satisfaction in your results",
      "Include examples of continuous learning and iteration",
      "Show initiative in driving positive change or improvement"
    ],
    
    keywordHints: [...COMPANY_VALUES.atlassian.core_values, ...COMPANY_VALUES.atlassian.culture_keywords],
    
    color: "bg-indigo-50 border-indigo-200", 
    accentColor: "text-indigo-600"
  },
  
  canva: {
    name: "Canva",
    tagline: "Empowering the world to design",
    description: "Canva focuses on democratizing design and empowering creativity. They value simplicity, accessibility, and creating tools that help everyone express their ideas visually.",
    
    coreValues: [
      {
        title: "Be a good human",
        description: "Act with kindness, empathy, and respect in all interactions and decisions",
        icon: <Heart className="h-5 w-5" />
      },
      {
        title: "Set the bar high",
        description: "Pursue excellence and high standards while maintaining sustainable growth",
        icon: <Target className="h-5 w-5" />
      },
      {
        title: "Steps not leaps",
        description: "Make steady, thoughtful progress rather than rushing toward unrealistic goals",
        icon: <CheckCircle className="h-5 w-5" />
      },
      {
        title: "Empower others",
        description: "Create tools and experiences that enable others to achieve their creative goals",
        icon: <Zap className="h-5 w-5" />
      }
    ],
    
    interviewFocus: [
      "User empowerment and accessibility",
      "Creative problem-solving and design thinking", 
      "Simplifying complex processes or tools",
      "Inclusive and user-friendly solutions",
      "Positive impact and meaningful work",
      "Balancing creativity with practical constraints"
    ],
    
    starTips: [
      "Show how you made something more accessible or user-friendly",
      "Highlight creative or innovative aspects of your solution",
      "Demonstrate empathy for user needs and experiences", 
      "Include examples of empowering others or enabling success",
      "Show balance between creative vision and practical execution"
    ],
    
    keywordHints: [...COMPANY_VALUES.canva.core_values, ...COMPANY_VALUES.canva.culture_keywords],
    
    color: "bg-purple-50 border-purple-200",
    accentColor: "text-purple-600"
  }
} as const;

export const CompanyBriefing: React.FC<CompanyBriefingProps> = ({ 
  company, 
  onStartPractice, 
  onBack 
}) => {
  const briefing = COMPANY_BRIEFINGS[company];
  
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Building2 className={`h-8 w-8 ${briefing.accentColor}`} />
          <h1 className="text-3xl font-bold">{briefing.name} Interview Preparation</h1>
        </div>
        <p className="text-lg text-muted-foreground italic">"{briefing.tagline}"</p>
        <p className="text-base max-w-2xl mx-auto">{briefing.description}</p>
      </div>

      {/* Core Values */}
      <Card className={briefing.color}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className={`h-5 w-5 ${briefing.accentColor}`} />
            Core Values & Culture
          </CardTitle>
          <CardDescription>
            Understanding these values will help you align your STAR method answers with what {briefing.name} looks for in candidates.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {briefing.coreValues.map((value, index) => (
              <div key={index} className="flex gap-3 p-3 bg-white rounded-lg border">
                <div className={briefing.accentColor}>
                  {value.icon}
                </div>
                <div>
                  <h4 className="font-semibold">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interview Focus Areas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className={`h-5 w-5 ${briefing.accentColor}`} />
            What Interviewers Look For
          </CardTitle>
          <CardDescription>
            Key competencies and behaviors that {briefing.name} values in behavioral interview responses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-2">
            {briefing.interviewFocus.map((focus, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle className={`h-4 w-4 ${briefing.accentColor}`} />
                <span className="text-sm">{focus}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* STAR Method Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className={`h-5 w-5 ${briefing.accentColor}`} />
            STAR Method Tips for {briefing.name}
          </CardTitle>
          <CardDescription>
            Specific guidance on crafting STAR responses that resonate with {briefing.name}'s values and culture.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {briefing.starTips.map((tip, index) => (
            <div key={index} className="flex gap-3">
              <div className={`mt-1 ${briefing.accentColor}`}>
                <ArrowRight className="h-4 w-4" />
              </div>
              <p className="text-sm">{tip}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Keyword Hints */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className={`h-5 w-5 ${briefing.accentColor}`} />
            Power Words & Keywords
          </CardTitle>
          <CardDescription>
            Include these keywords naturally in your responses to demonstrate alignment with {briefing.name}'s values.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {briefing.keywordHints.slice(0, 12).map((keyword, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-4">
        <Button variant="outline" onClick={onBack}>
          ← Back to Selection
        </Button>
        <Button 
          onClick={onStartPractice}
          className={`${briefing.accentColor} hover:opacity-90`}
        >
          Start {briefing.name} Practice →
        </Button>
      </div>
    </div>
  );
};