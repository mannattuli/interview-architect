import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  Bot, 
  CheckCircle, 
  AlertCircle, 
  Lightbulb, 
  TrendingUp,
  Star,
  Target,
  Award,
  Zap
} from "lucide-react";
import { Message, BotMessage, UserMessage } from "@/types/star";

interface ChatMessageProps {
  message: Message;
  onRetryQuestion?: () => void;
  onNewQuestion?: () => void;
}

const ChatMessage = ({ message, onRetryQuestion, onNewQuestion }: ChatMessageProps) => {
  const isBot = message.role === "bot";
  
  /**
   * RULE: Renders score breakdown for bot messages with scores
   */
  const renderScoreBreakdown = (botMessage: BotMessage) => {
    if (!botMessage.scores) return null;
    
    const { scores } = botMessage;
    
    return (
      <Card className="mt-4 p-4 bg-muted/50 border-accent/20">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <Target className="h-4 w-4 text-accent" />
              Performance Analysis
            </h4>
            <Badge 
              variant={scores.overall >= 8 ? "default" : scores.overall >= 6 ? "secondary" : "outline"}
              className="text-sm font-bold"
            >
              {scores.overall}/10
            </Badge>
          </div>
          
          <div className="space-y-3">
            {/* Conciseness Score */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium flex items-center gap-1">
                  <Zap className="h-3 w-3" />
                  Conciseness
                </span>
                <span className="text-muted-foreground">{scores.conciseness.score}/10</span>
              </div>
              <Progress value={scores.conciseness.score * 10} className="h-2" />
              <p className="text-xs text-muted-foreground">{scores.conciseness.feedback}</p>
            </div>
            
            {/* Impact Score */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Impact
                </span>
                <span className="text-muted-foreground">{scores.impact.score}/10</span>
              </div>
              <Progress value={scores.impact.score * 10} className="h-2" />
              <p className="text-xs text-muted-foreground">{scores.impact.feedback}</p>
            </div>
            
            {/* Alignment Score */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  Alignment
                </span>
                <span className="text-muted-foreground">{scores.alignment.score}/10</span>
              </div>
              <Progress value={scores.alignment.score * 10} className="h-2" />
              <p className="text-xs text-muted-foreground">{scores.alignment.feedback}</p>
            </div>
          </div>
        </div>
      </Card>
    );
  };

  /**
   * RULE: Gets message type badge for visual identification
   */
  const getMessageTypeBadge = (message: Message) => {
    if (message.role === "user") {
      const userMessage = message as UserMessage;
      switch (userMessage.messageType) {
        case 'initial-answer':
          return <Badge variant="outline" className="text-xs">Initial Answer</Badge>;
        case 'star-component':
          return <Badge variant="secondary" className="text-xs">STAR Component</Badge>;
        case 'confirmation':
          return <Badge variant="default" className="text-xs">Confirmation</Badge>;
        default:
          return null;
      }
    } else {
      const botMessage = message as BotMessage;
      switch (botMessage.messageType) {
        case 'question':
          return <Badge variant="default" className="text-xs bg-accent text-accent-foreground">Question</Badge>;
        case 'instruction':
          return <Badge variant="outline" className="text-xs">Instruction</Badge>;
        case 'feedback':
          return <Badge variant="secondary" className="text-xs">Feedback</Badge>;
        case 'score':
          return <Badge variant="default" className="text-xs bg-green-600 text-white">Score Report</Badge>;
        default:
          return null;
      }
    }
  };

  /**
   * RULE: Formats message content with enhanced visual styling and components
   */
  const formatMessageContent = (content: string) => {
    // Split content by lines and process each line
    const lines = content.split('\n');
    const formattedLines = lines.map((line, index) => {
      // Handle progress indicators with icons
      if (line.includes('🚀 **First Attempt**') || line.includes('📈 **Improvement Detected**') || line.includes('🔄 **Second Attempt**') || line.includes('💪 **Attempt')) {
        return (
          <div key={index} className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800 my-2">
            <TrendingUp className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800 dark:text-blue-200">{line.replace(/[🚀📈🔄💪]/g, '').trim()}</span>
          </div>
        );
      }
      
      // Handle pro tips with special styling
      if (line.includes('💡 **Pro Tip')) {
        return (
          <div key={index} className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-800 my-2">
            <Lightbulb className="h-4 w-4 text-amber-600 mt-0.5" />
            <span className="text-sm font-medium text-amber-800 dark:text-amber-200">{line.replace('💡', '').trim()}</span>
          </div>
        );
      }
      
      // Handle key takeaways with icons
      if (line.includes('🔑 **Key Takeaways:**')) {
        return (
          <div key={index} className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800 my-2">
            <Award className="h-4 w-4 text-green-600" />
            <span className="text-sm font-semibold text-green-800 dark:text-green-200">Key Takeaways:</span>
          </div>
        );
      }
      
      // Handle individual takeaways with better formatting
      if (line.includes('🎯') || line.includes('✂️') || line.includes('🎪') || line.includes('🌟') || line.includes('👍')) {
        const icon = line.match(/[🎯✂️🎪🌟👍]/)?.[0];
        const text = line.replace(/[🎯✂️🎪🌟👍]/g, '').trim();
        return (
          <div key={index} className="flex items-start gap-2 pl-6 py-1">
            <span className="text-lg">{icon}</span>
            <span className="text-sm text-muted-foreground">{text}</span>
          </div>
        );
      }
      
      // Handle call-to-action options with clickable buttons
      if (line.includes('🔄 **1)') || line.includes('➡️ **2)') || line.includes('➡️ **Continue') || line.includes('🔄 **Practice')) {
        const isRetry = line.includes('🔄');
        const buttonText = line.replace(/[🔄➡️]/g, '').replace(/\*\*/g, '').trim();
        
        return (
          <div key={index} className="my-2">
            <Button
              onClick={isRetry ? onRetryQuestion : onNewQuestion}
              variant={isRetry ? "outline" : "default"}
              className={`w-full justify-start gap-2 p-4 h-auto ${
                isRetry 
                  ? 'border-blue-200 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-950/20' 
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {isRetry ? (
                <Target className="h-4 w-4" />
              ) : (
                <CheckCircle className="h-4 w-4" />
              )}
              <span className="text-sm font-medium text-left">
                {buttonText}
              </span>
            </Button>
          </div>
        );
      }
      
      // Handle score breakdown headers
      if (line.includes('📊 **Your Score Breakdown:**')) {
        return (
          <div key={index} className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-950/20 rounded-lg border border-slate-200 dark:border-slate-800 my-2">
            <TrendingUp className="h-4 w-4 text-slate-600" />
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Your Score Breakdown:</span>
          </div>
        );
      }
      
      // Handle bold text (**text**)
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <span key={index}>
            {parts.map((part, partIndex) => 
              partIndex % 2 === 1 ? (
                <strong key={partIndex} className="font-semibold text-foreground">{part}</strong>
              ) : (
                <span key={partIndex}>{part}</span>
              )
            )}
          </span>
        );
      }
      
      // Handle bullet points (•)
      if (line.trim().startsWith('•')) {
        return (
          <div key={index} className="flex items-start gap-2 ml-4">
            <span className="text-accent mt-1">•</span>
            <span>{line.trim().substring(1).trim()}</span>
          </div>
        );
      }
      
      // Handle numbered lists
      if (/^\d+\./.test(line.trim())) {
        return (
          <div key={index} className="ml-4">
            {line}
          </div>
        );
      }
      
      // Handle quotes (lines starting with ")
      if (line.trim().startsWith('"') && line.trim().endsWith('"')) {
        return (
          <blockquote key={index} className="border-l-4 border-accent pl-4 italic bg-muted/30 py-2 rounded-r">
            {line.trim()}
          </blockquote>
        );
      }
      
      // Regular lines
      return line.trim() ? <div key={index}>{line}</div> : <br key={index} />;
    });
    
    return <div className="space-y-1">{formattedLines}</div>;
  };

  return (
    <div className={`flex gap-4 ${isBot ? "justify-start" : "justify-end"}`}>
      {isBot && (
        <Avatar className="h-8 w-8 border-2 border-accent/20">
          <AvatarFallback className="bg-accent text-accent-foreground">
            <Bot className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
      
      <div className={`max-w-[80%] space-y-2 ${isBot ? "" : "flex flex-col items-end"}`}>
        {/* Message Header */}
        <div className={`flex items-center gap-2 ${isBot ? "" : "flex-row-reverse"}`}>
          <span className="text-xs text-muted-foreground">
            {message.timestamp.toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
          {getMessageTypeBadge(message)}
        </div>
        
        {/* Message Content */}
        <Card className={`p-4 ${
          isBot 
            ? "bg-card border-border" 
            : "bg-accent text-accent-foreground border-accent"
        }`}>
          <div className={`text-sm leading-relaxed ${
            isBot ? "text-foreground" : "text-accent-foreground"
          }`}>
            {formatMessageContent(message.content)}
          </div>
          
          {/* Score Breakdown for Bot Messages */}
          {isBot && renderScoreBreakdown(message as BotMessage)}
        </Card>
      </div>
      
      {!isBot && (
        <Avatar className="h-8 w-8 border-2 border-accent/20">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};

export default ChatMessage;
