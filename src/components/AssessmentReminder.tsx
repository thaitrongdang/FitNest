import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Heart, Sparkles, TrendingUp } from 'lucide-react';

interface AssessmentReminderProps {
  onComplete: () => void;
  onDismiss: () => void;
}

export function AssessmentReminder({ onComplete, onDismiss }: AssessmentReminderProps) {
  return (
    <Card className="mx-4 mt-4 p-4 bg-gradient-to-r from-primary/5 to-accent-teal/5 border-primary/20">
      <div className="flex items-start justify-between space-x-3">
        <div className="flex-1 space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center">
              <Heart className="w-3 h-3 text-white" />
            </div>
            <h3 className="font-medium text-foreground">Complete Your Profile</h3>
            <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground px-2 py-0 text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              +25% Better Matches
            </Badge>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Finish your personality assessment to get more accurate compatibility scores and find better roommate matches.
          </p>
          
          <div className="flex items-center space-x-2">
            <Button 
              size="sm" 
              onClick={onComplete}
              className="bg-gradient-to-r from-primary to-accent-teal hover:from-primary/90 hover:to-accent-teal/90 text-white px-3 py-1 h-8 text-xs"
            >
              <TrendingUp className="w-3 h-3 mr-1" />
              Complete Assessment
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onDismiss}
              className="text-muted-foreground hover:text-foreground px-2 py-1 h-8 text-xs"
            >
              Maybe later
            </Button>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onDismiss}
          className="text-muted-foreground hover:text-foreground p-1 h-6 w-6"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}