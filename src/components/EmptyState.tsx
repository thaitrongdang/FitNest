import React from 'react';
import { Heart, Users, MessageCircle, Search, Home, UserX, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface EmptyStateProps {
  type: 'matches' | 'chats' | 'discovery' | 'listings' | 'no-results' | 'profile-incomplete';
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ type, title, description, actionLabel, onAction }: EmptyStateProps) {
  const getIcon = () => {
    switch (type) {
      case 'matches':
        return <Heart className="w-12 h-12 text-[#00B5A7]" />;
      case 'chats':
        return <MessageCircle className="w-12 h-12 text-[#00B5A7]" />;
      case 'discovery':
        return <Search className="w-12 h-12 text-[#00B5A7]" />;
      case 'listings':
        return <Home className="w-12 h-12 text-[#00B5A7]" />;
      case 'no-results':
        return <UserX className="w-12 h-12 text-gray-400" />;
      case 'profile-incomplete':
        return <Sparkles className="w-12 h-12 text-[#FFC400]" />;
      default:
        return <Search className="w-12 h-12 text-[#00B5A7]" />;
    }
  };

  const getDefaultContent = () => {
    switch (type) {
      case 'matches':
        return {
          title: 'No matches yet',
          description: 'Start swiping in the discovery section to find compatible roommates and build your matches list.',
          actionLabel: 'Start Discovering',
          illustration: (
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00B5A7]/10 to-[#00B5A7]/5 rounded-full"></div>
              <div className="absolute inset-4 bg-white rounded-full shadow-sm flex items-center justify-center">
                <Heart className="w-8 h-8 text-[#00B5A7]" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#FFC400] rounded-full flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            </div>
          )
        };
      case 'chats':
        return {
          title: 'No conversations yet',
          description: 'When you match with someone, you can start chatting here. Your conversations will appear in this list.',
          actionLabel: 'Find Matches',
          illustration: (
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00B5A7]/10 to-[#00B5A7]/5 rounded-full"></div>
              <div className="absolute inset-4 bg-white rounded-full shadow-sm flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-[#00B5A7]" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#00B5A7] rounded-full flex items-center justify-center">
                <Users className="w-3 h-3 text-white" />
              </div>
            </div>
          )
        };
      case 'discovery':
        return {
          title: 'All caught up!',
          description: 'You\'ve seen all available profiles. Check back later for new matches, or adjust your filters to see more options.',
          actionLabel: 'Adjust Filters',
          illustration: (
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00B5A7]/10 to-[#00B5A7]/5 rounded-full"></div>
              <div className="absolute inset-4 bg-white rounded-full shadow-sm flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-[#00B5A7]" />
              </div>
            </div>
          )
        };
      case 'listings':
        return {
          title: 'No listings available',
          description: 'There are no property listings matching your criteria right now. Try adjusting your filters or check back later.',
          actionLabel: 'Adjust Filters',
          illustration: (
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00B5A7]/10 to-[#00B5A7]/5 rounded-full"></div>
              <div className="absolute inset-4 bg-white rounded-full shadow-sm flex items-center justify-center">
                <Home className="w-8 h-8 text-[#00B5A7]" />
              </div>
            </div>
          )
        };
      case 'no-results':
        return {
          title: 'No results found',
          description: 'We couldn\'t find anything matching your search. Try different filters or check back later for new additions.',
          actionLabel: 'Clear Filters',
          illustration: (
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full"></div>
              <div className="absolute inset-4 bg-white rounded-full shadow-sm flex items-center justify-center">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
            </div>
          )
        };
      case 'profile-incomplete':
        return {
          title: 'Complete your profile',
          description: 'Add more details to your profile to get better matches and improve your visibility to other students.',
          actionLabel: 'Complete Profile',
          illustration: (
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFC400]/10 to-[#FFC400]/5 rounded-full"></div>
              <div className="absolute inset-4 bg-white rounded-full shadow-sm flex items-center justify-center">
                <Users className="w-8 h-8 text-[#FFC400]" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#FFC400] rounded-full flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            </div>
          )
        };
      default:
        return {
          title: 'Nothing here yet',
          description: 'This section is empty right now.',
          actionLabel: 'Get Started',
          illustration: getIcon()
        };
    }
  };

  const defaultContent = getDefaultContent();
  const finalTitle = title || defaultContent.title;
  const finalDescription = description || defaultContent.description;
  const finalActionLabel = actionLabel || defaultContent.actionLabel;

  return (
    <div className="min-h-[400px] flex items-center justify-center p-8">
      <Card className="max-w-sm w-full p-8 text-center border border-border/20 bg-white shadow-sm">
        {defaultContent.illustration || (
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#00B5A7]/10 flex items-center justify-center">
            {getIcon()}
          </div>
        )}
        
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-[#1A1A1A]">{finalTitle}</h3>
            <p className="text-muted-foreground leading-relaxed">{finalDescription}</p>
          </div>
          
          {onAction && (
            <Button 
              onClick={onAction}
              className="bg-[#00B5A7] hover:bg-[#00B5A7]/90 text-white"
            >
              {finalActionLabel}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}