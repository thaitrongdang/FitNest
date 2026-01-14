import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Settings, Edit3, Camera, MapPin, School, Heart, Shield, Bell, HelpCircle, LogOut, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Logo } from './Logo';

interface ProfileScreenProps {
  onEditProfile: () => void;
  onOpenSettings: () => void;
  onOpenHelp: () => void;
  onOpenNotifications: () => void;
  onLogout: () => void;
}

interface MenuItem {
  icon: React.ComponentType<any>;
  label: string;
  action: () => void;
  badge?: string;
  danger?: boolean;
}

const userProfile = {
  name: "Lê Tuấn Khải",
  age: 22,
  image: "https://images.unsplash.com/photo-1724225618444-39742c8185aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHZpZXRuYW1lc2UlMjBtYWxlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjY5OTcyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  university: "HCMUT",
  major: "Computer Science & AI",
  city: "Ho Chi Minh City",
  ward: "Phường Diên Hồng",
  bio: "Sinh viên KHMT năng động, thích khám phá quán cafe mới và đá bóng cuối tuần. Tìm bạn cùng phòng sạch sẽ, tôn trọng lẫn nhau để cùng chia sẻ trải nghiệm Sài Gòn!",
  interests: ["Machine Learning", "Mobile Gaming", "Coffee Culture", "Football", "Street Food", "Exploring HCMC"],
  verificationStatus: "verified"
};

const stats = [
  { label: "Profile Views", value: "238", trend: "+18%" },
  { label: "Total Matches", value: "12", trend: "+4" },
  { label: "Response Rate", value: "96%", trend: "+2%" }
];

export function ProfileScreen({ onEditProfile, onOpenSettings, onOpenHelp, onOpenNotifications, onLogout }: ProfileScreenProps) {
  const [notifications, setNotifications] = useState({
    matches: true,
    messages: true,
    marketing: false
  });

  const menuItems: MenuItem[] = [
    { icon: Edit3, label: "Edit Profile", action: onEditProfile },
    { icon: Camera, label: "Manage Photos", action: () => {} },
    { icon: Bell, label: "Notifications", action: onOpenNotifications },
    { icon: Settings, label: "Settings", action: onOpenSettings },
    { icon: Shield, label: "Privacy & Safety", action: onOpenSettings },
    { icon: Star, label: "Premium Features", action: () => {}, badge: "Pro" },
    { icon: HelpCircle, label: "Help & Support", action: onOpenHelp },
    { icon: LogOut, label: "Logout", action: onLogout, danger: true },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-medium">Profile</h1>
          <Button variant="ghost" size="sm">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="space-y-6 p-4">
        {/* Profile Card */}
        <Card className="p-6 text-center space-y-4 bg-gradient-to-br from-[#3B82F6]/5 to-[#06D6A0]/5">
          <div className="relative inline-block">
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto">
              <ImageWithFallback
                src={userProfile.image}
                alt={userProfile.name}
                className="w-full h-full object-cover"
              />
            </div>
            {userProfile.verificationStatus === 'verified' && (
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#06D6A0] rounded-full flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
            )}
            <Button 
              size="sm" 
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full p-0 bg-[#3B82F6] hover:bg-[#3B82F6]/90"
            >
              <Camera className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              <h2 className="text-2xl font-medium">{userProfile.name}</h2>
              <span className="text-lg text-muted-foreground">{userProfile.age}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <School className="w-4 h-4" />
              <span>{userProfile.major} at {userProfile.university}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{userProfile.city}, {userProfile.ward}</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {userProfile.bio}
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {userProfile.interests.map((interest, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {interest}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, index) => (
            <Card key={index} className="p-4 text-center space-y-1">
              <div className="text-xl font-medium text-[#3B82F6]">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
              <div className="text-xs text-[#06D6A0] font-medium">{stat.trend}</div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="p-4">
          <h3 className="font-medium mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col gap-2"
              onClick={onEditProfile}
            >
              <Edit3 className="w-6 h-6 text-[#3B82F6]" />
              <span className="text-sm">Edit Profile</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto p-4 flex flex-col gap-2"
            >
              <Camera className="w-6 h-6 text-[#FF6B6B]" />
              <span className="text-sm">Add Photos</span>
            </Button>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="p-4 space-y-4">
          <h3 className="font-medium">Notification Settings</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm font-medium">New Matches</div>
                <div className="text-xs text-muted-foreground">Get notified when you have new matches</div>
              </div>
              <Switch
                checked={notifications.matches}
                onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, matches: checked }))}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm font-medium">Messages</div>
                <div className="text-xs text-muted-foreground">Get notified of new messages</div>
              </div>
              <Switch
                checked={notifications.messages}
                onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, messages: checked }))}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm font-medium">Marketing</div>
                <div className="text-xs text-muted-foreground">Receive tips and updates</div>
              </div>
              <Switch
                checked={notifications.marketing}
                onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, marketing: checked }))}
              />
            </div>
          </div>
        </Card>

        {/* Menu Items */}
        <Card className="p-2">
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                className={`w-full justify-start h-auto p-4 ${
                  item.danger ? 'text-red-500 hover:text-red-600 hover:bg-red-50' : ''
                }`}
                onClick={item.action}
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <Badge className="bg-[#FF6B6B] text-white text-xs">
                    {item.badge}
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </Card>

        {/* App Info */}
        <div className="text-center text-xs text-muted-foreground space-y-1">
          <div>FitNest v1.0.0</div>
          <div className="flex justify-center gap-4">
            <button className="hover:text-foreground">Terms</button>
            <button className="hover:text-foreground">Privacy</button>
            <button className="hover:text-foreground">Support</button>
          </div>
        </div>
      </div>
    </div>
  );
}