import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  Bell, 
  Shield, 
  Heart, 
  MessageSquare, 
  Moon, 
  Globe, 
  HelpCircle,
  UserX,
  LogOut,
  Eye,
  ChevronRight
} from 'lucide-react';

interface SettingsScreenProps {
  onBack: () => void;
  onLogout: () => void;
}

export function SettingsScreen({ onBack, onLogout }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState({
    newMatches: true,
    messages: true,
    compatibilityScores: false,
    marketing: false,
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    showOnlineStatus: true,
    allowAnonymousViewing: false,
  });

  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    onLogout();
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Notifications */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-primary" />
              <h3 className="font-medium">Notifications</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">New Matches</p>
                  <p className="text-xs text-muted-foreground">Get notified about new roommate matches</p>
                </div>
                <Switch
                  checked={notifications.newMatches}
                  onCheckedChange={(checked) => 
                    setNotifications(prev => ({ ...prev, newMatches: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Messages</p>
                  <p className="text-xs text-muted-foreground">New chat messages from matches</p>
                </div>
                <Switch
                  checked={notifications.messages}
                  onCheckedChange={(checked) => 
                    setNotifications(prev => ({ ...prev, messages: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Compatibility Scores</p>
                  <p className="text-xs text-muted-foreground">Updates on high compatibility matches</p>
                </div>
                <Switch
                  checked={notifications.compatibilityScores}
                  onCheckedChange={(checked) => 
                    setNotifications(prev => ({ ...prev, compatibilityScores: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Marketing</p>
                  <p className="text-xs text-muted-foreground">Tips and feature updates</p>
                </div>
                <Switch
                  checked={notifications.marketing}
                  onCheckedChange={(checked) => 
                    setNotifications(prev => ({ ...prev, marketing: checked }))
                  }
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Privacy */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-accent-salmon" />
              <h3 className="font-medium">Privacy & Safety</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Profile Visible</p>
                  <p className="text-xs text-muted-foreground">Allow others to discover your profile</p>
                </div>
                <Switch
                  checked={privacy.profileVisible}
                  onCheckedChange={(checked) => 
                    setPrivacy(prev => ({ ...prev, profileVisible: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Show Online Status</p>
                  <p className="text-xs text-muted-foreground">Let matches see when you're active</p>
                </div>
                <Switch
                  checked={privacy.showOnlineStatus}
                  onCheckedChange={(checked) => 
                    setPrivacy(prev => ({ ...prev, showOnlineStatus: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Anonymous Profile Viewing</p>
                  <p className="text-xs text-muted-foreground">View profiles without them knowing</p>
                </div>
                <Switch
                  checked={privacy.allowAnonymousViewing}
                  onCheckedChange={(checked) => 
                    setPrivacy(prev => ({ ...prev, allowAnonymousViewing: checked }))
                  }
                />
              </div>
            </div>
          </div>
        </Card>

        {/* App Preferences */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Moon className="w-5 h-5 text-accent-teal" />
              <h3 className="font-medium">App Preferences</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">Switch to dark theme</p>
                </div>
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Language</p>
                    <p className="text-xs text-muted-foreground">German (Deutschland)</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </Card>

        {/* Support */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <HelpCircle className="w-5 h-5 text-primary" />
              <h3 className="font-medium">Support</h3>
            </div>
            
            <div className="space-y-3">
              <button className="flex items-center justify-between w-full text-left">
                <p className="text-sm font-medium">Help Center</p>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>

              <button className="flex items-center justify-between w-full text-left">
                <p className="text-sm font-medium">Contact Support</p>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>

              <button className="flex items-center justify-between w-full text-left">
                <p className="text-sm font-medium">Safety Guidelines</p>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>

              <button className="flex items-center justify-between w-full text-left">
                <p className="text-sm font-medium">Community Standards</p>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </Card>

        {/* Account Actions */}
        <Card className="p-4">
          <div className="space-y-4">
            <h3 className="font-medium text-destructive">Account Actions</h3>
            
            <div className="space-y-3">
              <button className="flex items-center space-x-3 w-full text-left text-muted-foreground hover:text-foreground transition-colors">
                <UserX className="w-4 h-4" />
                <p className="text-sm">Deactivate Account</p>
              </button>

              <Separator />

              <button 
                onClick={handleLogout}
                className="flex items-center space-x-3 w-full text-left text-destructive hover:text-destructive/80 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <p className="text-sm font-medium">Log Out</p>
              </button>
            </div>
          </div>
        </Card>

        {/* App Info */}
        <div className="text-center text-xs text-muted-foreground space-y-1">
          <p>FitNest v1.0.0</p>
          <p>Made with ❤️ for Ho Chi Minh City students</p>
        </div>
      </div>
    </div>
  );
}