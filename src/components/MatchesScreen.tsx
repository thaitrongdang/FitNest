import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MessageSquare, Heart, Filter, Search, Compass } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { EmptyState } from './EmptyState';
import { getMatchedProfiles } from '../data/profiles';

interface Match {
  id: number;
  name: string;
  age: number;
  image: string;
  compatibility: number;
  lastMessage?: string;
  timeAgo: string;
  isOnline: boolean;
  major: string;
  university: string;
}

interface MatchesScreenProps {
  onViewProfile: (match: Match) => void;
  onStartChat: (match: Match) => void;
  userAnswers: Record<number, any>;
}

export function MatchesScreen({ onViewProfile, onStartChat, userAnswers }: MatchesScreenProps) {
  // Get matched profiles based on user answers
  const matchedProfiles = getMatchedProfiles(userAnswers, 70);
  
  // Convert to Match format with mock data for timeAgo and isOnline
  const matches: Match[] = matchedProfiles.map((profile, index) => ({
    id: profile.id,
    name: profile.name,
    age: profile.age,
    image: profile.image,
    compatibility: profile.compatibility,
    major: profile.major,
    university: profile.university,
    timeAgo: index === 0 ? '2h ago' : index === 1 ? '5h ago' : index === 2 ? '1d ago' : index === 3 ? '2d ago' : index < 6 ? `${index}d ago` : '1w ago',
    isOnline: index < 3 // First 3 are online
  }));

  const getCompatibilityColor = (score: number) => {
    if (score >= 85) return 'bg-[#00B5A7] text-white';
    if (score >= 70) return 'bg-[#FFC400] text-[#1A1A1A]';
    return 'bg-gray-400 text-white';
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium">Your Matches</h1>
            <p className="text-sm text-muted-foreground">{matches.length} compatible roommates</p>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search matches..."
            className="pl-10 bg-muted/50 border-0"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 text-center space-y-1 bg-gradient-to-br from-[#06D6A0]/10 to-[#06D6A0]/5 border-[#06D6A0]/20">
            <div className="text-2xl font-medium text-[#06D6A0]">{matches.length}</div>
            <div className="text-xs text-muted-foreground">Total Matches</div>
          </Card>
          <Card className="p-4 text-center space-y-1 bg-gradient-to-br from-[#FF6B6B]/10 to-[#FF6B6B]/5 border-[#FF6B6B]/20">
            <div className="text-2xl font-medium text-[#FF6B6B]">
              {matches.filter(m => m.lastMessage).length}
            </div>
            <div className="text-xs text-muted-foreground">Active Chats</div>
          </Card>
          <Card className="p-4 text-center space-y-1 bg-gradient-to-br from-[#3B82F6]/10 to-[#3B82F6]/5 border-[#3B82F6]/20">
            <div className="text-2xl font-medium text-[#3B82F6]">
              {matches.filter(m => m.timeAgo.includes('h') || m.timeAgo.includes('1d')).length}
            </div>
            <div className="text-xs text-muted-foreground">Recent Activity</div>
          </Card>
        </div>
      </div>

      {/* Matches List */}
      <div className="px-4 space-y-3">
        {matches.map((match) => (
          <Card 
            key={match.id} 
            className="p-4 hover:shadow-lg transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            onClick={() => onViewProfile(match)}
          >
            <div className="flex items-center gap-4">
              {/* Profile Image */}
              <div className="relative">
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <ImageWithFallback
                    src={match.image}
                    alt={match.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {(match.timeAgo.includes('h') || match.timeAgo.includes('1d')) && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#06D6A0] border-2 border-background rounded-full"></div>
                )}
              </div>

              {/* Match Info */}
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{match.name}</h3>
                    <span className="text-sm text-muted-foreground">{match.age}</span>
                  </div>
                  <Badge 
                    className={`px-2 py-1 text-xs ${getCompatibilityColor(match.compatibility)}`}
                  >
                    {match.compatibility}%
                  </Badge>
                </div>
                
                <div className="text-sm text-muted-foreground">{match.major}</div>
                
                {match.lastMessage ? (
                  <div className="text-sm text-muted-foreground line-clamp-1">
                    {match.lastMessage}
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground italic">
                    Start a conversation!
                  </div>
                )}
                
                <div className="text-xs text-muted-foreground">{match.timeAgo}</div>
              </div>

              {/* Action Button */}
              <Button
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onStartChat(match);
                }}
                className="bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 text-white shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State (if no matches) */}
      {matches.length === 0 && (
        <EmptyState 
          type="matches"
          onAction={() => {/* Navigate to discover tab */}}
        />
      )}
    </div>
  );
}