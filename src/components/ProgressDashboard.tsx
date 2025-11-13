/**
 * Progress Dashboard Component
 * 
 * Displays user progress, statistics, and session history for the Interview Architect.
 * Provides insights into improvement trends and practice patterns.
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  Clock, 
  Target, 
  Award, 
  Calendar,
  BarChart3,
  History,
  Settings,
  Download,
  Trash2
} from 'lucide-react';
import { 
  getUserStats, 
  getSessionHistory, 
  getUserSettings,
  saveUserSettings,
  clearAllData,
  exportUserData,
  UserStats,
  SessionHistoryEntry,
  UserSettings
} from '@/utils/sessionStorage';

interface ProgressDashboardProps {
  onClose: () => void;
}

const ProgressDashboard = ({ onClose }: ProgressDashboardProps) => {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [history, setHistory] = useState<SessionHistoryEntry[]>([]);
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setStats(getUserStats());
    setHistory(getSessionHistory());
    setSettings(getUserSettings());
  };

  const handleExportData = () => {
    const data = exportUserData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-architect-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all your progress data? This action cannot be undone.')) {
      clearAllData();
      loadData();
    }
  };

  const handleSettingsChange = (newSettings: UserSettings) => {
    setSettings(newSettings);
    saveUserSettings(newSettings);
  };

  if (!stats || !settings) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your progress...</p>
        </div>
      </div>
    );
  }

  const completionRate = stats.totalSessions > 0 ? (stats.completedSessions / stats.totalSessions) * 100 : 0;
  const improvementTrend = stats.improvementTrend.length >= 2 
    ? stats.improvementTrend[stats.improvementTrend.length - 1] - stats.improvementTrend[0]
    : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Progress Dashboard</h1>
            <p className="text-sm text-muted-foreground">Track your interview preparation journey</p>
          </div>
          <Button variant="outline" onClick={onClose}>
            Back to Practice
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalSessions}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.completedSessions} completed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.averageScore.toFixed(1)}</div>
                  <p className="text-xs text-muted-foreground">
                    Best: {stats.bestScore.toFixed(1)}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Practice Time</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{Math.round(stats.totalPracticeTime / 60)}h</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.totalPracticeTime % 60}m total
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Improvement</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {improvementTrend > 0 ? '+' : ''}{improvementTrend.toFixed(1)}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Recent trend
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Progress Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Completion Rate</CardTitle>
                  <CardDescription>
                    Percentage of sessions completed successfully
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={completionRate} className="w-full" />
                  <div className="flex justify-between text-sm">
                    <span>{stats.completedSessions} completed</span>
                    <span>{completionRate.toFixed(1)}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Companies Practiced</CardTitle>
                  <CardDescription>
                    Your experience across different companies
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {stats.companiesAttempted.length > 0 ? (
                      stats.companiesAttempted.map(company => (
                        <div key={company} className="flex items-center justify-between">
                          <span className="capitalize">{company}</span>
                          <Badge variant={company === stats.favoriteCompany ? "default" : "secondary"}>
                            {company === stats.favoriteCompany ? "Favorite" : "Practiced"}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No company-specific practice yet
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Session History
                </CardTitle>
                <CardDescription>
                  Your recent practice sessions and performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                {history.length > 0 ? (
                  <div className="space-y-4">
                    {history.slice(0, 10).map((session) => (
                      <div key={session.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-sm">
                              {session.question.text.length > 80 
                                ? `${session.question.text.substring(0, 80)}...`
                                : session.question.text
                              }
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              {session.question.company && (
                                <Badge variant="outline" className="text-xs">
                                  {session.question.company}
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground">
                                {session.duration}min
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {session.attemptCount} attempt{session.attemptCount > 1 ? 's' : ''}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            {session.finalScore !== undefined ? (
                              <div className="text-lg font-bold">
                                {session.finalScore.toFixed(1)}
                              </div>
                            ) : (
                              <Badge variant="secondary">Incomplete</Badge>
                            )}
                            <div className="text-xs text-muted-foreground">
                              {session.completedAt.toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        {session.keyInsights.length > 0 && (
                          <div className="pt-2 border-t">
                            <p className="text-xs font-medium text-muted-foreground mb-1">Key Insights:</p>
                            <div className="flex flex-wrap gap-1">
                              {session.keyInsights.map((insight, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {insight}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No practice sessions yet</p>
                    <p className="text-sm text-muted-foreground">Start practicing to see your history here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Performance Analytics
                </CardTitle>
                <CardDescription>
                  Detailed insights into your improvement journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                {stats.improvementTrend.length > 0 ? (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium mb-2">Recent Performance Trend</h4>
                      <div className="flex items-end gap-2 h-32">
                        {stats.improvementTrend.map((score, index) => (
                          <div key={index} className="flex-1 flex flex-col items-center">
                            <div 
                              className="bg-primary rounded-t w-full min-h-[4px]"
                              style={{ height: `${(score / 10) * 100}%` }}
                            />
                            <span className="text-xs text-muted-foreground mt-1">
                              {score.toFixed(1)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Strengths</h4>
                        <div className="space-y-1">
                          {stats.averageScore >= 8 && (
                            <Badge variant="default">Excellent STAR Structure</Badge>
                          )}
                          {stats.completedSessions >= 5 && (
                            <Badge variant="default">Consistent Practice</Badge>
                          )}
                          {improvementTrend > 1 && (
                            <Badge variant="default">Strong Improvement</Badge>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Areas for Growth</h4>
                        <div className="space-y-1">
                          {stats.averageScore < 6 && (
                            <Badge variant="outline">Focus on STAR Components</Badge>
                          )}
                          {completionRate < 70 && (
                            <Badge variant="outline">Complete More Sessions</Badge>
                          )}
                          {stats.companiesAttempted.length < 2 && (
                            <Badge variant="outline">Try Different Companies</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Not enough data for analytics</p>
                    <p className="text-sm text-muted-foreground">Complete a few sessions to see insights</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Preferences
                </CardTitle>
                <CardDescription>
                  Customize your practice experience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium">Preferred Company</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={settings.preferredCompany || ''}
                    onChange={(e) => handleSettingsChange({
                      ...settings,
                      preferredCompany: e.target.value || undefined
                    })}
                  >
                    <option value="">No preference</option>
                    <option value="google">Google</option>
                    <option value="atlassian">Atlassian</option>
                    <option value="canva">Canva</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium">Difficulty Level</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={settings.difficultyLevel}
                    onChange={(e) => handleSettingsChange({
                      ...settings,
                      difficultyLevel: e.target.value as UserSettings['difficultyLevel']
                    })}
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                    <option value="mixed">Mixed</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Show Detailed Feedback</label>
                  <input
                    type="checkbox"
                    checked={settings.showDetailedFeedback}
                    onChange={(e) => handleSettingsChange({
                      ...settings,
                      showDetailedFeedback: e.target.checked
                    })}
                    className="rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Auto-save Progress</label>
                  <input
                    type="checkbox"
                    checked={settings.autoSaveProgress}
                    onChange={(e) => handleSettingsChange({
                      ...settings,
                      autoSaveProgress: e.target.checked
                    })}
                    className="rounded"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Management</CardTitle>
                <CardDescription>
                  Export or clear your progress data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  variant="outline" 
                  onClick={handleExportData}
                  className="w-full justify-start"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Progress Data
                </Button>
                
                <Button 
                  variant="destructive" 
                  onClick={handleClearData}
                  className="w-full justify-start"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All Data
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProgressDashboard;