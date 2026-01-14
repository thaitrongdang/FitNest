import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Logo } from './Logo';
import { Shield, Users, Sparkles, Mail, Lock, User, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onSignIn: () => void;
}

export function LandingPage({ onSignIn }: LandingPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No validation needed for demo - allow any input
    onSignIn();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Clean Minimal Hero */}
      <div className="relative min-h-screen flex flex-col">
        {/* Simple Header */}
        <header className="px-4 py-6">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            <Logo size="md" variant="default" showText={true} />
            <div className="flex items-center space-x-3">
              <Button 
                variant="ghost" 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-muted-foreground hover:text-foreground"
                size="sm"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </Button>
              <Logo size="sm" variant="minimal" showText={false} />
            </div>
          </div>
        </header>

        {/* Centered Content */}
        <div className="flex-1 flex items-center justify-center px-4 pb-16">
          <div className="max-w-5xl mx-auto w-full">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center space-y-12 lg:space-y-0">
              
              {/* Left: Simple Message */}
              <div className="text-center lg:text-left space-y-8">
                <div className="space-y-6">
                  <Badge variant="secondary" className="inline-flex items-center space-x-2 bg-primary/10 text-primary border-primary/20">
                    <Sparkles className="w-4 h-4" />
                    <span>AI-Powered</span>
                  </Badge>
                  
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                    Find Your Perfect
                    <span className="bg-gradient-to-r from-primary to-accent-teal bg-clip-text text-transparent block">
                      Roommate
                    </span>
                  </h1>
                  
                  <p className="text-lg sm:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0">
                    Connect with compatible Ho Chi Minh City students through intelligent AI matching.
                  </p>
                </div>

                {/* Simple Features */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 sm:gap-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">Verified Students</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-accent-teal/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-accent-teal" />
                    </div>
                    <span className="text-sm font-medium text-foreground">Smart Matching</span>
                  </div>
                </div>

                {/* Simple Stats - REMOVED */}
              </div>

              {/* Right: Clean Sign In Form */}
              <div className="flex justify-center lg:justify-end">
                <Card className="p-8 w-full max-w-md bg-white/90 backdrop-blur-sm border-border/50 shadow-2xl">
                  <div className="space-y-6">
                    <div className="text-center space-y-2">
                      <h2 className="text-2xl font-semibold text-foreground">
                        {isSignUp ? 'Get Started' : 'Welcome Back'}
                      </h2>
                      <p className="text-muted-foreground">
                        {isSignUp 
                          ? 'Create your account to find roommates' 
                          : 'Sign in to your account'
                        }
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {isSignUp && (
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input
                              type="text"
                              placeholder="Your full name"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="pl-10 bg-input-background border-border/50 focus:border-primary h-12"
                            />
                          </div>
                        </div>
                      )}
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="your.email@university.de"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-10 bg-input-background border-border/50 focus:border-primary h-12"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                          <Input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10 bg-input-background border-border/50 focus:border-primary h-12"
                          />
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-primary to-accent-teal hover:from-primary/90 hover:to-accent-teal/90 text-white h-12"
                      >
                        {isSignUp ? 'Create Account' : 'Sign In'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>

                    <div className="text-center">
                      <button
                        onClick={() => setIsSignUp(!isSignUp)}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {isSignUp 
                          ? 'Already have an account? Sign in' 
                          : "Don't have an account? Sign up"
                        }
                      </button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}