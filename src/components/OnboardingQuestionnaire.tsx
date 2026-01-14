import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Slider } from './ui/slider';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Heart, ArrowLeft, ArrowRight, Sparkles, SkipForward } from 'lucide-react';
import { Logo } from './Logo';

interface QuestionnaireProps {
  onComplete: (answers: Record<number, any>) => void;
  onSkip: () => void;
  userAnswers: Record<number, any>;
  setUserAnswers: (answers: Record<number, any> | ((prev: Record<number, any>) => Record<number, any>)) => void;
}

const questions = [
  {
    id: 1,
    type: 'likert',
    question: 'I prefer a quiet living environment',
    category: 'Lifestyle'
  },
  {
    id: 2,
    type: 'slider',
    question: 'How often do you clean common areas?',
    category: 'Habits',
    options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Daily']
  },
  {
    id: 3,
    type: 'radio',
    question: 'Do you smoke?',
    category: 'Lifestyle',
    options: ['Yes', 'No', 'Occasionally']
  },
  {
    id: 4,
    type: 'likert',
    question: 'I enjoy having guests over frequently',
    category: 'Social'
  },
  {
    id: 5,
    type: 'slider',
    question: 'How late do you typically stay up?',
    category: 'Schedule',
    options: ['9 PM', '10 PM', '11 PM', '12 AM', '1 AM+']
  },
  {
    id: 6,
    type: 'switch',
    question: 'Are you comfortable sharing kitchen appliances?',
    category: 'Sharing'
  },
  {
    id: 7,
    type: 'likert',
    question: 'I prefer to keep personal items organized',
    category: 'Organization'
  },
  {
    id: 8,
    type: 'radio',
    question: 'What\'s your study preference?',
    category: 'Academic',
    options: ['Complete silence', 'Quiet background noise', 'Music okay', 'Any environment']
  }
];

export function OnboardingQuestionnaire({ onComplete, onSkip, userAnswers, setUserAnswers }: QuestionnaireProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>(userAnswers);

  const handleAnswer = (questionId: number, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    setUserAnswers((prev: Record<number, any>) => ({ ...prev, [questionId]: answer }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];
  const currentAnswer = answers[question.id];

  const renderQuestion = () => {
    switch (question.type) {
      case 'likert':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Strongly Disagree</span>
                <span>Strongly Agree</span>
              </div>
              <Slider
                value={currentAnswer ? [currentAnswer] : [3]}
                onValueChange={(value) => handleAnswer(question.id, value[0])}
                max={5}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>5</span>
              </div>
            </div>
          </div>
        );
      
      case 'slider':
        return (
          <div className="space-y-6">
            <Slider
              value={currentAnswer ? [currentAnswer] : [2]}
              onValueChange={(value) => handleAnswer(question.id, value[0])}
              max={4}
              min={0}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              {question.options?.map((option, index) => (
                <span key={index} className="text-center">{option}</span>
              ))}
            </div>
          </div>
        );
      
      case 'radio':
        return (
          <RadioGroup
            value={currentAnswer}
            onValueChange={(value) => handleAnswer(question.id, value)}
            className="space-y-3"
          >
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border/50">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="cursor-pointer flex-1 font-medium">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        );
      
      case 'switch':
        return (
          <div className="flex gap-4">
            <Button
              type="button"
              variant={currentAnswer === true ? 'default' : 'outline'}
              className="flex-1"
              onClick={() => handleAnswer(question.id, true)}
            >
              Yes
            </Button>

            <Button
              type="button"
              variant={currentAnswer === false ? 'default' : 'outline'}
              className="flex-1"
              onClick={() => handleAnswer(question.id, false)}
            >
              No
            </Button>
          </div>
        );

      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent-teal/5 flex flex-col">
      {/* Header with Progress */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-sm border-b border-border/50 p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Logo size="sm" variant="default" showText={false} />
            <div>
              <h1 className="font-semibold text-foreground">Personality Assessment</h1>
              <p className="text-xs text-muted-foreground">Help us find your perfect match</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onSkip}
              className="text-muted-foreground hover:text-foreground px-2 py-1 text-xs"
            >
              <SkipForward className="w-3 h-3 mr-1" />
              Skip for now
            </Button>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              {currentQuestion + 1}/{questions.length}
            </Badge>
          </div>
        </div>
        <div className="space-y-2">
          <Progress value={progress} className="h-3 bg-muted/50" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Getting started</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 p-4 flex items-center justify-center">
        <div className="w-full max-w-lg space-y-6">
          <Card className="p-8 space-y-8 bg-white/80 backdrop-blur-sm border-border/50 shadow-xl">
            <div className="space-y-4 text-center">
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                <Sparkles className="w-3 h-3 mr-1" />
                {question.category}
              </Badge>
              <h2 className="text-xl font-semibold text-foreground leading-relaxed">
                {question.question}
              </h2>
            </div>
            
            <div className="space-y-6">
              {renderQuestion()}
            </div>
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="sticky bottom-0 bg-background/80 backdrop-blur-sm border-t border-border/50 p-4">
        <div className="max-w-lg mx-auto">
          <div className="flex gap-3">
            {currentQuestion > 0 && (
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                className="flex-1 border-border/50 hover:bg-muted/50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
            <Button 
              onClick={handleNext}
              className="flex-1 bg-gradient-to-r from-primary to-accent-teal hover:from-primary/90 hover:to-accent-teal/90 text-white"
              disabled={currentAnswer === undefined}
              size="lg"
            >
              {currentQuestion === questions.length - 1 ? (
                <>
                  Complete Assessment
                  <Sparkles className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}