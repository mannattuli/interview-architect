import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, Users, Lightbulb } from 'lucide-react';
import { Question } from '@/types/star';
import { GENERAL_QUESTIONS, GOOGLE_QUESTIONS, ATLASSIAN_QUESTIONS, CANVA_QUESTIONS } from '@/data/questions';
import { CompanyBriefing } from './CompanyBriefing';

interface QuestionSelectorProps {
  onSelect: (question: Question) => void;
}

export const QuestionSelector: React.FC<QuestionSelectorProps> = ({ onSelect }) => {
  const [showBriefing, setShowBriefing] = useState<'google' | 'atlassian' | 'canva' | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<'google' | 'atlassian' | 'canva' | null>(null);

  // If showing briefing, render the CompanyBriefing component
  if (showBriefing) {
    return (
      <CompanyBriefing
        company={showBriefing}
        onStartPractice={() => {
          // Get a random question from the selected company
          const questions = showBriefing === 'google' ? GOOGLE_QUESTIONS :
                          showBriefing === 'atlassian' ? ATLASSIAN_QUESTIONS :
                          CANVA_QUESTIONS;
          const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
          onSelect(randomQuestion);
        }}
        onBack={() => setShowBriefing(null)}
      />
    );
  }

  const handleGeneralQuestionSelect = () => {
    const randomQuestion = GENERAL_QUESTIONS[Math.floor(Math.random() * GENERAL_QUESTIONS.length)];
    onSelect(randomQuestion);
  };

  const handleCompanySelect = (company: 'google' | 'atlassian' | 'canva') => {
    setSelectedCompany(company);
    setShowBriefing(company);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Choose Your Interview Focus</h2>
        <p className="text-lg text-muted-foreground">
          Select the type of interview questions you'd like to practice with our STAR method coaching system.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* General Questions */}
        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6 text-blue-600" />
              General Behavioral Questions
            </CardTitle>
            <CardDescription>
              Practice fundamental behavioral interview skills with questions applicable to any company.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Focus Areas:</p>
              <div className="flex flex-wrap gap-1">
                <Badge variant="secondary" className="text-xs">Teamwork</Badge>
                <Badge variant="secondary" className="text-xs">Problem Solving</Badge>
                <Badge variant="secondary" className="text-xs">Leadership</Badge>
                <Badge variant="secondary" className="text-xs">Communication</Badge>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {GENERAL_QUESTIONS.length} questions available
            </p>
            <Button 
              onClick={handleGeneralQuestionSelect}
              className="w-full"
            >
              Start General Practice
            </Button>
          </CardContent>
        </Card>

        {/* Company-Specific Questions */}
        <Card className="hover:shadow-lg transition-shadow border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-purple-600" />
              Company-Specific Questions
            </CardTitle>
            <CardDescription>
              Practice with questions tailored to specific company values and culture.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Get company briefings and practice questions aligned with their values:
            </p>
            
            <div className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => handleCompanySelect('google')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">G</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Google</div>
                    <div className="text-xs text-muted-foreground">{GOOGLE_QUESTIONS.length} questions</div>
                  </div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => handleCompanySelect('atlassian')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-indigo-600 font-bold text-sm">A</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Atlassian</div>
                    <div className="text-xs text-muted-foreground">{ATLASSIAN_QUESTIONS.length} questions</div>
                  </div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => handleCompanySelect('canva')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold text-sm">C</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Canva</div>
                    <div className="text-xs text-muted-foreground">{CANVA_QUESTIONS.length} questions</div>
                  </div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Lightbulb className="h-4 w-4" />
          <span>All coaching uses the rule-based STAR method framework</span>
        </div>
        <p className="text-xs text-muted-foreground">
          No AI or machine learning - purely structured behavioral interview coaching
        </p>
      </div>
    </div>
  );
};
