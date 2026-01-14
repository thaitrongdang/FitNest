import React from 'react';
import { Sparkles, Heart, Users } from 'lucide-react';
import { Logo } from './Logo';

interface LoadingStateProps {
  message?: string;
  type?: 'default' | 'matching' | 'profile' | 'listings';
}

export function LoadingState({ message, type = 'default' }: LoadingStateProps) {
  const getIcon = () => {
    switch (type) {
      case 'matching':
        return <Sparkles className="w-8 h-8 text-[#00B5A7]" />;
      case 'profile':
        return <Users className="w-8 h-8 text-[#00B5A7]" />;
      case 'listings':
        return <Heart className="w-8 h-8 text-[#00B5A7]" />;
      default:
        return <Logo size="lg" showText={false} />;
    }
  };

  const getMessage = () => {
    if (message) return message;
    
    switch (type) {
      case 'matching':
        return 'Finding your perfect matches...';
      case 'profile':
        return 'Loading profile details...';
      case 'listings':
        return 'Searching for listings...';
      default:
        return 'Loading...';
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="animate-pulse">
            {getIcon()}
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-medium text-[#1A1A1A]">{getMessage()}</h3>
          <div className="flex justify-center space-x-1">
            <div className="w-2 h-2 bg-[#00B5A7] rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-[#00B5A7] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-[#00B5A7] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Skeleton components for loading states
export function ProfileCardSkeleton() {
  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-xl shadow-xl border border-border/20 overflow-hidden animate-pulse">
      <div className="w-full h-80 bg-gray-200"></div>
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
        <div className="flex gap-2">
          <div className="h-6 bg-gray-200 rounded w-20"></div>
          <div className="h-6 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
    </div>
  );
}

export function ListingCardSkeleton() {
  return (
    <div className="w-full bg-white rounded-xl shadow-xl border border-border/20 overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-gray-200"></div>
      <div className="p-4 space-y-3">
        <div className="space-y-2">
          <div className="h-5 bg-gray-200 rounded w-4/5"></div>
          <div className="h-4 bg-gray-200 rounded w-3/5"></div>
        </div>
        <div className="flex justify-between items-center">
          <div className="h-6 bg-gray-200 rounded w-16"></div>
          <div className="h-6 bg-gray-200 rounded w-20"></div>
        </div>
      </div>
    </div>
  );
}

export function ChatMessageSkeleton() {
  return (
    <div className="flex items-start space-x-3 animate-pulse">
      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  );
}