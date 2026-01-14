import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { ArrowLeft, Send, Phone, Video, MoreVertical, Smile } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Message {
  id: number;
  text: string;
  timestamp: string;
  isOwn: boolean;
}

interface ChatUser {
  id: number;
  name: string;
  image: string;
  isOnline: boolean;
  lastSeen?: string;
}

interface ChatScreenProps {
  user: ChatUser;
  onBack: () => void;
}

const mockMessages: Message[] = [
  {
    id: 1,
    text: "Chào bạn! Mình thấy mình cùng thích đi cafe nhỉ ☕",
    timestamp: "2h ago",
    isOwn: false
  },
  {
    id: 2,
    text: "Ừa đúng rồi! Cuối tuần vừa rồi mình mới đi thử quán mới ở Thảo Điền nè",
    timestamp: "2h ago",
    isOwn: true
  },
  {
    id: 3,
    text: "Hay ghê! Mình cũng đang muốn khám phá thêm quán cafe ở Sài Gòn. Bạn có gợi ý nào không?",
    timestamp: "1h ago",
    isOwn: false
  },
  {
    id: 4,
    text: "Có nhiều lắm! Quán ở Nguyễn Huệ view đẹp lắm, hợp lắm để ngồi học bài hoặc làm việc đó!",
    timestamp: "1h ago",
    isOwn: true
  },
  {
    id: 5,
    text: "Oke nghe hay đấy! À mà mình thấy bạn cũng đang tìm người ở ghép phải không? Bạn đang xem khu vực nào?",
    timestamp: "45m ago",
    isOwn: false
  },
  {
    id: 6,
    text: "Đúng rồi! Mình đang tìm quanh quận 1, 3 hoặc Bình Thạnh. Tốt nhất là gần trường và có chỗ để xe tiện",
    timestamp: "40m ago",
    isOwn: true
  },
  {
    id: 7,
    text: "Hay quá! Mình tìm được mấy chỗ ở quận 3 nhìn ổn đó. Chiều nay rảnh không đi xem cùng luôn?",
    timestamp: "30m ago",
    isOwn: false
  }
];

export function ChatScreen({ user, onBack }: ChatScreenProps) {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: messages.length + 1,
        text: newMessage,
        timestamp: 'now',
        isOwn: true
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Chat Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border p-4 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <div className="relative">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <ImageWithFallback
                src={user.image}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            {!user.lastSeen && (
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#06D6A0] border-2 border-background rounded-full"></div>
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="font-medium">{user.name}</h3>
            <p className="text-xs text-muted-foreground">
              {user.lastSeen || 'Active recently'}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Phone className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Video className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
        {/* Match Notification */}
        <div className="flex justify-center">
          <Card className="p-4 bg-gradient-to-r from-[#06D6A0]/10 to-[#FF6B6B]/10 border-[#06D6A0]/20">
            <div className="text-center space-y-2">
              <div className="text-sm font-medium">🎉 You matched with {user.name}!</div>
              <div className="text-xs text-muted-foreground">
                Start the conversation and find your perfect roommate
              </div>
            </div>
          </Card>
        </div>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                message.isOwn
                  ? 'bg-[#3B82F6] text-white rounded-br-md'
                  : 'bg-muted text-foreground rounded-bl-md'
              }`}
            >
              <p className="text-sm leading-relaxed">{message.text}</p>
              <p
                className={`text-xs mt-1 ${
                  message.isOwn ? 'text-blue-100' : 'text-muted-foreground'
                }`}
              >
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}

        {/* Typing Indicator - Simplified */}
        <div className="flex justify-start">
          <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-2 max-w-[80%]">
            <div className="text-xs text-muted-foreground">Typing...</div>
          </div>
        </div>
      </div>

      {/* Message Input */}
      <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t border-border p-4">
        <div className="flex items-end gap-3">
          <Button variant="ghost" size="sm" className="mb-2">
            <Smile className="w-5 h-5" />
          </Button>
          
          <div className="flex-1">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="bg-muted/50 border-0 rounded-full px-4 py-3 resize-none min-h-[44px]"
            />
          </div>
          
          <Button
            size="sm"
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="bg-[#3B82F6] hover:bg-[#3B82F6]/90 rounded-full w-11 h-11 p-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Quick Actions */}
        <div className="flex gap-2 mt-3">
          <Button variant="outline" size="sm" className="text-xs">
            📍 Share location
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            🏠 View apartments
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            📅 Schedule viewing
          </Button>
        </div>
      </div>
    </div>
  );
}