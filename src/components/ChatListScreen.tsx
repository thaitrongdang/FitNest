import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Search, MessageSquare, Filter } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Chat {
  id: number;
  name: string;
  image: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
  compatibility: number;
}

interface ChatListScreenProps {
  onOpenChat: (chat: Chat) => void;
}

const mockChats = [
  {
    id: 1,
    name: "Nguyễn Minh Anh",
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    lastMessage: "Chiều nay mình rảnh, đi xem phòng luôn nhé!",
    timestamp: "5m",
    unreadCount: 2,
    isOnline: true,
    compatibility: 94
  },
  {
    id: 4,
    name: "Hoàng Minh Tuấn",
    image: "https://images.unsplash.com/photo-1642731065790-8ac3f70b1fba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    lastMessage: "Quán cafe bên trường mở đến 11pm nha",
    timestamp: "1h",
    unreadCount: 0,
    isOnline: true,
    compatibility: 91
  },
  {
    id: 2,
    name: "Trần Quốc Bảo",
    image: "figma:asset/6515b67d9f620752768e809b2f83d15019343573.png",
    lastMessage: "Oke để mình hỏi chủ nhà xem sao nhé",
    timestamp: "2d",
    unreadCount: 1,
    isOnline: false,
    compatibility: 89
  },
  {
    id: 3,
    name: "Lê Thị Hương",
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    lastMessage: "Mình thích chỗ đó lắm, budget cũng vừa ý",
    timestamp: "3d",
    unreadCount: 0,
    isOnline: false,
    compatibility: 87
  },
  {
    id: 5,
    name: "Đặng Khánh Linh",
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    lastMessage: "Thanks! Tối mai gặp tại sảnh nhé",
    timestamp: "4d",
    unreadCount: 0,
    isOnline: false,
    compatibility: 85
  },
  {
    id: 6,
    name: "Vũ Hoàng Long",
    image: "https://images.unsplash.com/photo-1647934786533-f3c15896410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbGUlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY2OTk2NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    lastMessage: "Nhà có wifi và điều hòa đầy đủ nha",
    timestamp: "5d",
    unreadCount: 0,
    isOnline: false,
    compatibility: 79
  },
  {
    id: 7,
    name: "Trương Mỹ Linh",
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    lastMessage: "Chia tiền điện nước đều nhau nha bạn",
    timestamp: "1w",
    unreadCount: 0,
    isOnline: true,
    compatibility: 93
  }
];

export function ChatListScreen({ onOpenChat }: ChatListScreenProps) {
  const totalUnread = mockChats.reduce((sum, chat) => sum + chat.unreadCount, 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium">Messages</h1>
            <p className="text-sm text-muted-foreground">
              {totalUnread > 0 ? `${totalUnread} new messages` : 'All caught up!'}
            </p>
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
            placeholder="Search conversations..."
            className="pl-10 bg-muted/50 border-0"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 text-center space-y-1 bg-gradient-to-br from-[#3B82F6]/10 to-[#3B82F6]/5 border-[#3B82F6]/20">
            <div className="text-xl font-medium text-[#3B82F6]">{mockChats.length}</div>
            <div className="text-xs text-muted-foreground">Active Chats</div>
          </Card>
          <Card className="p-4 text-center space-y-1 bg-gradient-to-br from-[#06D6A0]/10 to-[#06D6A0]/5 border-[#06D6A0]/20">
            <div className="text-xl font-medium text-[#06D6A0]">
              {mockChats.filter(c => c.timestamp.includes('h') || c.timestamp.includes('1d')).length}
            </div>
            <div className="text-xs text-muted-foreground">Recent Activity</div>
          </Card>
        </div>
      </div>

      {/* Chat List */}
      <div className="px-4 space-y-2">
        {mockChats.map((chat) => (
          <Card 
            key={chat.id}
            className="p-4 hover:shadow-md transition-all duration-200 hover:scale-[1.01] cursor-pointer"
            onClick={() => onOpenChat(chat)}
          >
            <div className="flex items-center gap-4">
              {/* Profile Image */}
              <div className="relative">
                <div className="w-14 h-14 rounded-full overflow-hidden">
                  <ImageWithFallback
                    src={chat.image}
                    alt={chat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {(chat.timestamp.includes('h') || chat.timestamp.includes('1d')) && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#06D6A0] border-2 border-background rounded-full"></div>
                )}
              </div>

              {/* Chat Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-medium truncate ${
                    chat.unreadCount > 0 ? 'text-foreground' : 'text-foreground'
                  }`}>
                    {chat.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{chat.timestamp}</span>
                    {chat.unreadCount > 0 && (
                      <Badge className="bg-[#FF6B6B] text-white text-xs min-w-[20px] h-5 flex items-center justify-center">
                        {chat.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
                
                <p className={`text-sm truncate ${
                  chat.unreadCount > 0 ? 'font-medium text-foreground' : 'text-muted-foreground'
                }`}>
                  {chat.lastMessage}
                </p>
                
                <div className="flex items-center justify-between mt-2">
                  <Badge 
                    variant="outline" 
                    className="text-xs border-[#06D6A0] text-[#06D6A0]"
                  >
                    {chat.compatibility}% match
                  </Badge>
                  
                  {(chat.timestamp.includes('h') || chat.timestamp.includes('1d')) && (
                    <span className="text-xs text-[#06D6A0] font-medium">Active</span>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {mockChats.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-[#3B82F6]/20 to-[#06D6A0]/20 rounded-full flex items-center justify-center mb-6">
            <MessageSquare className="w-12 h-12 text-[#3B82F6]" />
          </div>
          <h3 className="text-xl font-medium mb-2">No conversations yet</h3>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Start matching with potential roommates to begin conversations!
          </p>
          <Button>
            Start Discovering
          </Button>
        </div>
      )}

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-4">
        <Button 
          size="lg"
          className="w-14 h-14 rounded-full bg-[#3B82F6] hover:bg-[#3B82F6]/90 shadow-lg"
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}