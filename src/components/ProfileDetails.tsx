import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, MessageSquare, Shield, Volume2, Utensils, Clock, Users, BookOpen } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Profile {
  id: number;
  name: string;
  age: number;
  city: string;
  university: string;
  image: string;
  compatibility: number;
  major: string;
}

interface ProfileDetailsProps {
  profile: Profile;
  onBack: () => void;
}

const compatibilityMetrics = [
  { category: 'Cleanliness', score: 95, icon: Shield, status: 'high' },
  { category: 'Noise Tolerance', score: 88, icon: Volume2, status: 'high' },
  { category: 'Cooking Habits', score: 75, icon: Utensils, status: 'medium' },
  { category: 'Schedule Match', score: 82, icon: Clock, status: 'high' },
  { category: 'Social Activity', score: 65, icon: Users, status: 'medium' },
  { category: 'Study Habits', score: 90, icon: BookOpen, status: 'high' }
];

const profileDetails = {
  bio: "Sinh viên ngành Khoa học Máy tính tại HCMUT, thích đi cafe và chơi thể thao cuối tuần. Đang tìm bạn cùng phòng gọn gàng, thích không gian yên tĩnh để học bài và thỉnh thoảng đi khám phá Sài Gòn.",
  interests: ["Coffee Culture", "Football", "Street Food", "Mobile Gaming", "Exploring HCMC"],
  languages: ["Vietnamese (Native)", "English (Fluent)", "Chinese (Basic)"],
  lifestyle: {
    sleepSchedule: "11 PM - 6:30 AM",
    cleaningFrequency: "Every 2-3 days",
    guestPolicy: "Friends welcome on weekends",
    smoking: "Non-smoker",
    pets: "No pets preferred"
  }
};

export function ProfileDetails({ profile, onBack }: ProfileDetailsProps) {
  const getScoreColor = (score: number, status: string) => {
    if (status === 'high') return 'bg-[#00B5A7]';
    if (status === 'medium') return 'bg-[#FFC400]';
    return 'bg-gray-400';
  };

  const getStatusBadge = (status: string) => {
    if (status === 'high') return <Badge className="bg-[#00B5A7]/10 text-[#00B5A7] border-[#00B5A7]/20 hover:bg-[#00B5A7]/10">✓ High Alignment</Badge>;
    if (status === 'medium') return <Badge className="bg-[#FFC400]/10 text-[#1A1A1A] border-[#FFC400]/20 hover:bg-[#FFC400]/10">⚠️ Potential Conflict</Badge>;
    return <Badge variant="secondary">Needs Discussion</Badge>;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border p-4 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-medium">{profile.name}'s Profile</h1>
          </div>
        </div>
      </div>

      <div className="space-y-6 pb-20">
        {/* Hero Section */}
        <div className="relative">
          <div className="aspect-[4/3] w-full">
            <ImageWithFallback
              src={profile.image}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Profile Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white">
            <div className="flex items-end justify-between">
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <h1 className="text-3xl font-medium">{profile.name}</h1>
                  <span className="text-xl opacity-90">{profile.age}</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <span>{profile.major}</span>
                  <span>•</span>
                  <span>{profile.university}</span>
                  <span>•</span>
                  <span>{profile.city}</span>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-3xl font-medium text-[#06D6A0]">{profile.compatibility}%</div>
                <div className="text-sm opacity-90">Compatibility</div>
              </div>
            </div>
          </div>
        </div>

        {/* Compatibility Metrics */}
        <div className="px-4 space-y-4">
          <h2 className="font-medium">Compatibility Analysis</h2>
          <Card className="p-6 space-y-4">
            {compatibilityMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium">{metric.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{metric.score}%</span>
                      {getStatusBadge(metric.status)}
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${getScoreColor(metric.score, metric.status)}`}
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </Card>
        </div>

        {/* About Section */}
        <div className="px-4 space-y-4">
          <h2 className="font-medium">About {profile.name}</h2>
          <Card className="p-6 space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              {profileDetails.bio}
            </p>
            
            <div className="space-y-3">
              <h3 className="font-medium">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {profileDetails.interests.map((interest, index) => (
                  <Badge key={index} variant="secondary">{interest}</Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-medium">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {profileDetails.languages.map((language, index) => (
                  <Badge key={index} variant="outline">{language}</Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Lifestyle Details */}
        <div className="px-4 space-y-4">
          <h2 className="font-medium">Lifestyle Details</h2>
          <Card className="p-6 space-y-4">
            {Object.entries(profileDetails.lifestyle).map(([key, value], index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                <span className="capitalize text-muted-foreground">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* Fixed CTA Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4">
        <Button 
          size="lg" 
          className="w-full bg-[#FF6B6B] hover:bg-[#FF6B6B]/90"
        >
          <MessageSquare className="w-5 h-5 mr-2" />
          Connect with {profile.name}
        </Button>
      </div>
    </div>
  );
}