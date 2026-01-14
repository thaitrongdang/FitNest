import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Heart, 
  MessageCircle, 
  Star, 
  Users, 
  Shield,
  Sparkles,
  Clock,
  Check,
  Trash2
} from 'lucide-react';

interface NotificationsScreenProps {
  onBack: () => void;
}

interface Notification {
  id: string;
  type: 'match' | 'message' | 'compatibility' | 'safety' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  image?: string;
  user?: {
    name: string;
    image: string;
  };
}

export function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'match',
      title: 'New Match!',
      message: 'You and Emma both liked each other. Start chatting!',
      timestamp: '2 minutes ago',
      isRead: false,
      user: {
        name: 'Emma',
        image: 'https://images.unsplash.com/photo-1758521540968-3af0cc2074a0?w=400'
      }
    },
    {
      id: '2',
      type: 'message',
      title: 'New Message',
      message: 'Lucas: "Hey! I saw you\'re also studying at TUM. Would love to chat about..."',
      timestamp: '1 hour ago',
      isRead: false,
      user: {
        name: 'Lucas',
        image: 'https://images.unsplash.com/photo-1686543972836-ad63f87f984b?w=400'
      }
    },
    {
      id: '3',
      type: 'compatibility',
      title: 'High Compatibility Match',
      message: 'Sophie has a 94% compatibility score with you! Check out her profile.',
      timestamp: '3 hours ago',
      isRead: true,
      user: {
        name: 'Sophie',
        image: 'https://images.unsplash.com/photo-1589696709085-58e1b5e18338?w=400'
      }
    },
    {
      id: '4',
      type: 'system',
      title: 'Profile Boost',
      message: 'Complete your profile to get 3x more matches! Add more photos and preferences.',
      timestamp: '1 day ago',
      isRead: true
    },
    {
      id: '5',
      type: 'message',
      title: 'New Message',
      message: 'Emma: "Thanks for the match! I\'d love to know more about your study habits."',
      timestamp: '1 day ago',
      isRead: true,
      user: {
        name: 'Emma',
        image: 'https://images.unsplash.com/photo-1758521540968-3af0cc2074a0?w=400'
      }
    },
    {
      id: '6',
      type: 'safety',
      title: 'Safety Reminder',
      message: 'Remember to meet potential roommates in public places first. Stay safe!',
      timestamp: '2 days ago',
      isRead: true
    },
    {
      id: '7',
      type: 'compatibility',
      title: 'Weekly Match Summary',
      message: 'You received 5 new matches this week with an average compatibility of 87%!',
      timestamp: '3 days ago',
      isRead: true
    }
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'match':
        return <Heart className="w-4 h-4 text-accent-salmon" />;
      case 'message':
        return <MessageCircle className="w-4 h-4 text-primary" />;
      case 'compatibility':
        return <Sparkles className="w-4 h-4 text-accent-teal" />;
      case 'safety':
        return <Shield className="w-4 h-4 text-orange-500" />;
      case 'system':
        return <Star className="w-4 h-4 text-purple-500" />;
      default:
        return <Users className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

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
            <span>Notifications</span>
          </button>
          
          {unreadCount > 0 && (
            <Badge variant="secondary" className="bg-accent-salmon/10 text-accent-salmon">
              {unreadCount} new
            </Badge>
          )}
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        {/* Actions */}
        {unreadCount > 0 && (
          <div className="flex justify-end">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={markAllAsRead}
              className="text-primary hover:text-primary/80"
            >
              <Check className="w-4 h-4 mr-2" />
              Mark all as read
            </Button>
          </div>
        )}

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <Card className="p-8 text-center">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mx-auto">
                  <MessageCircle className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium">No notifications yet</h3>
                  <p className="text-sm text-muted-foreground">
                    We'll notify you about matches, messages, and updates here.
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            notifications.map((notification) => (
              <Card 
                key={notification.id} 
                className={`p-4 transition-all duration-200 ${
                  !notification.isRead 
                    ? 'border-primary/20 bg-primary/5' 
                    : 'hover:bg-muted/30'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Avatar or Icon */}
                  <div className="flex-shrink-0">
                    {notification.user ? (
                      <Avatar className="w-10 h-10">
                        <ImageWithFallback
                          src={notification.user.image}
                          alt={notification.user.name}
                          className="w-full h-full object-cover"
                        />
                        <AvatarFallback>
                          {notification.user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center">
                        {getNotificationIcon(notification.type)}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <p className="font-medium text-sm">{notification.title}</p>
                          {!notification.isRead && (
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{notification.timestamp}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center space-x-1 ml-2">
                        {!notification.isRead && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markAsRead(notification.id)}
                            className="h-8 w-8 p-0 hover:bg-primary/10"
                          >
                            <Check className="w-4 h-4 text-primary" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="h-8 w-8 p-0 hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Settings Link */}
        <Card className="p-4 border-dashed border-muted-foreground/30">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Want to customize your notifications?
            </p>
            <Button variant="outline" size="sm">
              Notification Settings
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}