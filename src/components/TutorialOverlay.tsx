import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  MessageCircle, 
  Sparkles,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

interface TutorialOverlayProps {
  onClose: () => void;
  onComplete: () => void;
}

const tutorialSteps = [
  {
    title: "Welcome to FitNest!",
    description: "Let's show you how to find your perfect roommate in just a few simple steps.",
    icon: Sparkles,
    gradient: "from-primary to-accent-teal"
  },
  {
    title: "Swipe to Match",
    description: "Swipe right (❤️) on profiles you like, or swipe left (✖️) to pass. When both of you swipe right, it's a match!",
    icon: ArrowRight,
    gradient: "from-accent-salmon to-accent-teal"
  },
  {
    title: "Check Compatibility",
    description: "Our AI calculates compatibility scores based on your preferences, lifestyle, and study habits. Look for high scores!",
    icon: Heart,
    gradient: "from-accent-teal to-primary"
  },
  {
    title: "Start Chatting",
    description: "Once you match, start chatting! Get to know each other and plan a meetup in a safe, public place.",
    icon: MessageCircle,
    gradient: "from-primary to-accent-salmon"
  }
];

export function TutorialOverlay({ onClose, onComplete }: TutorialOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const skip = () => {
    onComplete();
  };

  const currentTutorial = tutorialSteps[currentStep];
  const Icon = currentTutorial.icon;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm border-border/50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/30">
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="text-xs">
              {currentStep + 1} of {tutorialSteps.length}
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Icon */}
          <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${currentTutorial.gradient} flex items-center justify-center`}>
            <Icon className="w-8 h-8 text-white" />
          </div>

          {/* Text */}
          <div className="text-center space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              {currentTutorial.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {currentTutorial.description}
            </p>
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center space-x-2">
            {tutorialSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStep
                    ? 'bg-primary'
                    : index < currentStep
                    ? 'bg-accent-teal'
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-border/30">
          <div className="flex items-center space-x-2">
            {currentStep > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={prevStep}
                className="text-muted-foreground hover:text-foreground"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back
              </Button>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={skip}
              className="text-muted-foreground hover:text-foreground"
            >
              Skip
            </Button>
            <Button
              onClick={nextStep}
              className={`bg-gradient-to-r ${currentTutorial.gradient} hover:opacity-90 text-white`}
            >
              {currentStep === tutorialSteps.length - 1 ? (
                'Get Started'
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}