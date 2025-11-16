import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Target, Users, TrendingUp, BarChart3, MessageSquare, Award } from 'lucide-react';
import { QuestionSelector } from '@/components/QuestionSelector';
import ChatInterface from '@/components/ChatInterface';
import ProgressDashboard from '@/components/ProgressDashboard';
import robotHelper from '@/robot-helper.png';

const Index = () => {
  const [currentView, setCurrentView] = useState<'home' | 'practice' | 'chat' | 'progress'>('home');

  const handleStartPractice = () => {
    setCurrentView('practice');
  };

  const handleStartChat = () => {
    setCurrentView('chat');
  };

  const handleViewProgress = () => {
    setCurrentView('progress');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  if (currentView === 'practice') {
    return <QuestionSelector onSelect={handleStartChat} />;
  }

  if (currentView === 'chat') {
    return <ChatInterface onBack={handleBackToHome} />;
  }

  if (currentView === 'progress') {
    return <ProgressDashboard onClose={handleBackToHome} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="text-center lg:text-left animate-fade-in">
              <h1 className="text-hero text-white mb-8">
                The Interview Architect
              </h1>
              <p className="text-body-lg text-white/90 mb-6">
                Build confidence. Master the STAR method. Land your dream role.
              </p>
              <p className="text-body text-white/80 mb-12">
                A personal interview coach designed for UNSW Engineering students preparing for top-tier tech companies.
              </p>
              <Button
                className="btn-hero animate-glow-pulse"
                onClick={handleStartPractice}
              >
                <MessageSquare className="mr-2 h-5 w-5" />
                Start Practice Session
              </Button>
            </div>

            {/* Right side - Robot Image */}
            <div className="relative flex justify-center lg:justify-end items-center animate-slide-up">
              <div className="w-full max-w-md lg:max-w-lg">
                <img
                  src={robotHelper}
                  alt="Interview Helper Robot"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/10 pointer-events-none" />
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-section text-center mb-20 text-foreground">
            Master Your Interview Skills
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="card-premium animate-slide-up">
              <div className="icon-container mb-6">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-card-title mb-4 text-card-foreground">
                STAR Method Coaching
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Learn to structure your answers professionally with step-by-step guidance through Situation, Task, Action, and Result.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card-premium animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="icon-container mb-6">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-card-title mb-4 text-card-foreground">
                Company-Specific Prep
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Practice with customized modules for Google, Atlassian, Canva, and more. Learn what each company values most.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card-premium animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="icon-container mb-6">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-card-title mb-4 text-card-foreground">
                Performance Analytics
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Get instant feedback with rule-based scoring on conciseness, impact, and alignment with company values.
              </p>
            </div>

            {/* Feature 4 - Progress Tracking */}
            <div className="card-premium animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="icon-container mb-6">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-card-title mb-4 text-card-foreground">
                Progress Tracking
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Track your improvement over time with detailed analytics and session history.
              </p>
              <Button 
                className="btn-secondary w-full"
                onClick={handleViewProgress}
              >
                View Progress
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-section text-center mb-20 text-foreground">
            How It Works
          </h2>
          
          <div className="space-y-12">
            {[
              {
                step: "1",
                title: "Choose Your Question",
                description: "Select from behavioral questions or practice for specific companies like Google or Atlassian."
              },
              {
                step: "2",
                title: "Break It Down",
                description: "The coach guides you through the STAR method, helping you structure each part of your story."
              },
              {
                step: "3",
                title: "Get Feedback",
                description: "Receive instant scoring and constructive tips on conciseness, impact, and company alignment."
              },
              {
                step: "4",
                title: "Improve & Retry",
                description: "Use the feedback to refine your answer and try again until you nail it."
              }
            ].map((item, index) => (
              <div key={index} className="flex gap-8 items-start animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-2xl flex-shrink-0 shadow-glow">
                  {item.step}
                </div>
                <div className="pt-2">
                  <h3 className="text-card-title mb-3 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-section mb-8 text-foreground">
            Ready to Ace Your Next Interview?
          </h2>
          <p className="text-body-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Join UNSW students who are building confidence and landing their dream roles.
          </p>
          <Button
            className="btn-hero animate-pulse-soft"
            onClick={handleStartPractice}
          >
            <MessageSquare className="mr-2 h-5 w-5" />
            Start Your First Session
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 bg-gradient-subtle">
        <div className="container mx-auto max-w-6xl text-center text-muted-foreground">
          <p className="text-body">The Interview Architect - Built for UNSW Engineering Students</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
