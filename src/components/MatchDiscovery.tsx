import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Heart, Info, Sparkles, User, SlidersHorizontal, Users, Home, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ListingCard } from './ListingCard';
import type { Listing } from './ListingCard';
import { Logo } from './Logo';
import { EmptyState } from './EmptyState';
import { AssessmentReminder } from './AssessmentReminder';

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

interface MatchDiscoveryProps {
  onViewProfile: (profile: Profile) => void;
  onViewListing: (listing: Listing) => void;
  onOpenFilters: () => void;
  showAssessmentReminder?: boolean;
}

const mockProfiles: Profile[] = [
  {
    id: 1,
    name: "Lê Tuấn Khải",
    age: 22,
    city: "Phường Diên Hồng",
    university: "HCMUT",
    image: "https://images.unsplash.com/photo-1724225618444-39742c8185aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHZpZXRuYW1lc2UlMjBtYWxlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjY5OTcyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 98,
    major: "Computer Science & AI"
  },
  {
    id: 2,
    name: "Nguyễn Minh Anh",
    age: 22,
    city: "District 1",
    university: "HCMUT",
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 94,
    major: "Artificial Intelligence"
  },
  {
    id: 3,
    name: "Trần Quốc Bảo",
    age: 23,
    city: "District 3",
    university: "UEH",
    image: "figma:asset/6515b67d9f620752768e809b2f83d15019343573.png",
    compatibility: 89,
    major: "Business & Innovation"
  },
  {
    id: 4,
    name: "Lê Thị Hương",
    age: 21,
    city: "Bình Thạnh",
    university: "VNUHCM",
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 87,
    major: "Environmental Engineering"
  },
  {
    id: 5,
    name: "Phạm Thu Trang",
    age: 24,
    city: "District 10",
    university: "HCMUS",
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 82,
    major: "Cognitive Psychology"
  },
  {
    id: 6,
    name: "Vũ Hoàng Long",
    age: 22,
    city: "Thủ Đức",
    university: "HCMUT",
    image: "https://images.unsplash.com/photo-1647934786533-f3c15896410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbGUlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY2OTk2NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 79,
    major: "Digital Media Arts"
  },
  {
    id: 7,
    name: "Đặng Khánh Linh",
    age: 23,
    city: "District 7",
    university: "RMIT Vietnam",
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 85,
    major: "International Business"
  },
  {
    id: 8,
    name: "Hoàng Minh Tuấn",
    age: 21,
    city: "District 5",
    university: "HCMUT",
    image: "https://images.unsplash.com/photo-1642731065790-8ac3f70b1fba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 91,
    major: "Computer Science"
  },
  {
    id: 9,
    name: "Bùi Thanh Hà",
    age: 20,
    city: "Gò Vấp",
    university: "HCMUS",
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 88,
    major: "Biotechnology"
  },
  {
    id: 10,
    name: "Ngô Văn Hùng",
    age: 24,
    city: "Phú Nhuận",
    university: "UEH",
    image: "https://images.unsplash.com/photo-1647934786533-f3c15896410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbGUlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY2OTk2NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 76,
    major: "Finance & Banking"
  },
  {
    id: 11,
    name: "Trương Mỹ Linh",
    age: 22,
    city: "Tân Bình",
    university: "VNUHCM",
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 93,
    major: "Software Engineering"
  },
  {
    id: 12,
    name: "Phan Đức Anh",
    age: 23,
    city: "District 2",
    university: "RMIT Vietnam",
    image: "https://images.unsplash.com/photo-1642731065790-8ac3f70b1fba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 84,
    major: "Marketing & Communications"
  },
  {
    id: 13,
    name: "Võ Thị Mai",
    age: 21,
    city: "District 8",
    university: "HCMUT",
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 90,
    major: "Mechanical Engineering"
  },
  {
    id: 14,
    name: "Lý Quang Minh",
    age: 22,
    city: "District 11",
    university: "HCMUS",
    image: "https://images.unsplash.com/photo-1647934786533-f3c15896410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbGUlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY2OTk2NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 78,
    major: "Data Science"
  },
  {
    id: 15,
    name: "Đinh Thùy Dương",
    age: 20,
    city: "Tân Phú",
    university: "HUFLIT",
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 86,
    major: "English Translation"
  },
  {
    id: 16,
    name: "Dương Văn Nam",
    age: 23,
    city: "Bình Tân",
    university: "UEH",
    image: "https://images.unsplash.com/photo-1642731065790-8ac3f70b1fba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    compatibility: 81,
    major: "Economics"
  }
];

const mockListings: Listing[] = [
  {
    id: 1,
    title: "Phòng trọ hiện đại tại Phường Diên Hồng",
    price: 3800000,
    size: 35,
    location: "Phường Diên Hồng, TP. Hồ Chí Minh",
    images: [
      "https://images.unsplash.com/photo-1611234688667-76b6d8fadd75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGFwYXJ0bWVudCUyMGJlZHJvb218ZW58MXx8fHwxNzY2OTk2NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1741317228370-fc25f460cc57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjB2aWV0bmFtfGVufDF8fHx8MTc2Njk5NjYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    fitScore: 98,
    host: {
      name: "Lê Tuấn Khải",
      image: "https://images.unsplash.com/photo-1724225618444-39742c8185aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHZpZXRuYW1lc2UlMjBtYWxlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjY5OTcyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      compatibility: 98
    },
    features: ["WiFi tốc độ cao", "Điều hòa", "Gần trường HCMUT", "An ninh 24/7", "Máy giặt chung"],
    description: "Phòng trọ sạch sẽ, thoáng mát tại Phường Diên Hồng. Gần trường HCMUT, thuận tiện đi lại. Khu vực an ninh, yên tĩnh, phù hợp cho sinh viên học tập và nghỉ ngơi."
  },
  {
    id: 2,
    title: "Căn hộ 2 phòng ngủ hiện đại gần HCMUT",
    price: 5500000,
    size: 65,
    location: "Quận 1, TP. Hồ Chí Minh",
    images: [
      "https://images.unsplash.com/photo-1751945964402-a6cfc0ca9200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtJTIwYXBhcnRtZW50JTIwaW50ZXJpb3IlMjBtb2Rlcm58ZW58MXx8fHwxNzY2OTk2NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1741317228370-fc25f460cc57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjB2aWV0bmFtfGVufDF8fHx8MTc2Njk5NjYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    fitScore: 92,
    host: {
      name: "Nguyễn Minh Anh",
      image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      compatibility: 94
    },
    features: ["WiFi tốc độ cao", "Bếp chung", "Chỗ để xe", "Ban công", "Máy giặt"],
    description: "Căn hộ sáng sủa, hiện đại, lý tưởng cho sinh viên. Cách trường HCMUT chỉ 10 phút, giao thông công cộng thuận tiện. Căn hộ có bếp đầy đủ tiện nghi, phòng khách thoải mái và ban công thoáng mát."
  },
  {
    id: 3,
    title: "Phòng trọ ấm cúng tại Quận 3", 
    price: 4200000,
    size: 52,
    location: "Quận 3, TP. Hồ Chí Minh",
    images: [
      "https://images.unsplash.com/photo-1737737168323-5462353e89a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWlnb24lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjY5OTY2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1611234688667-76b6d8fadd75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGFwYXJ0bWVudCUyMGJlZHJvb218ZW58MXx8fHwxNzY2OTk2NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    fitScore: 87,
    host: {
      name: "Trần Quốc Bảo",
      image: "figma:asset/6515b67d9f620752768e809b2f83d15019343573.png",
      compatibility: 89
    },
    features: ["Bao WiFi", "Phòng khách chung", "Gần trường UEH", "Đầy đủ nội thất", "Cộng đồng sinh viên"],
    description: "Trải nghiệm cuộc sống sinh viên Sài Gòn! Lý tưởng cho những bạn muốn hòa mình vào văn hóa sôi động của thành phố. Gần trường UEH và nhiều quán cafe, quán ăn."
  },
  {
    id: 4,
    title: "Ký túc xá sinh viên - Thủ Đức",
    price: 3000000,
    size: 28,
    location: "Thủ Đức, TP. Hồ Chí Minh",
    images: [
      "https://images.unsplash.com/photo-1715146392566-021de8d5d9de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxobyUyMGNoaSUyMG1pbmglMjBjaXR5JTIwaG91c2luZ3xlbnwxfHx8fDE3NjY5OTY2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    fitScore: 78,
    host: {
      name: "Lê Thị Hương",
      image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      compatibility: 82
    },
    features: ["Bao điện nước", "Phòng học chung", "Hoạt động cộng đồng", "Phòng gym", "Bảo vệ 24/7"],
    description: "Ký túc xá hiện đại với không khí cộng đồng thân thiện. Lý tưởng cho sinh viên năm nhất muốn kết bạn và tập trung học tập. Gần các trường đại học tại Thủ Đức."
  },
  {
    id: 5,
    title: "Nhà trọ truyền thống tại Quận Bình Thạnh",
    price: 4500000,
    size: 58,
    location: "Bình Thạnh, TP. Hồ Chí Minh",
    images: [
      "https://images.unsplash.com/photo-1741317228370-fc25f460cc57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjB2aWV0bmFtfGVufDF8fHx8MTc2Njk5NjYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    fitScore: 85,
    host: {
      name: "Hoàng Minh Tuấn",
      image: "https://images.unsplash.com/photo-1642731065790-8ac3f70b1fba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      compatibility: 88
    },
    features: ["Trần cao", "Gần xe buýt", "Khu vực sáng tạo", "Nhiều quán cafe", "Cộng đồng nghệ thuật"],
    description: "Nhà trọ đẹp với không gian thoải mái. Nằm trong khu Bình Thạnh sôi động với nhiều quán cafe, gallery nghệ thuật. Lý tưởng cho sinh viên sáng tạo."
  }
];

export function MatchDiscovery({ onViewProfile, onViewListing, onOpenFilters, showAssessmentReminder = false }: MatchDiscoveryProps) {
  const [activeTab, setActiveTab] = useState<'roommates' | 'listings'>('roommates');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (currentIndex >= mockProfiles.length - 1) {
      // Reset to beginning when reaching the end
      setCurrentIndex(0);
      return;
    }
    
    setSwipeDirection(direction);
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setSwipeDirection(null);
    }, 300);
  };

  const getCompatibilityColor = (score: number) => {
    if (score >= 85) return 'bg-[#00B5A7] text-white';
    if (score >= 70) return 'bg-[#FFC400] text-[#1A1A1A]';
    return 'bg-gray-400 text-white';
  };

  const currentData = activeTab === 'roommates' ? mockProfiles : mockListings;
  const isRoommates = activeTab === 'roommates';

  if (currentIndex >= currentData.length) {
    return (
      <div className="min-h-screen bg-white flex flex-col pb-20">
        {/* Header with Tabs */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-border p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Logo size="lg" variant="default" showText={false} />
              <div>
                <h1 className="text-2xl font-semibold text-[#1A1A1A]">Discover</h1>
                <p className="text-sm text-muted-foreground">Find your perfect match</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={onOpenFilters}
              className="h-8 w-8 p-0"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => {
                setActiveTab('roommates');
                setCurrentIndex(0);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md transition-all ${
                activeTab === 'roommates' 
                  ? 'bg-white shadow-sm text-[#1A1A1A] border-b-2 border-[#00B5A7]' 
                  : 'text-muted-foreground'
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="font-medium">Roommates</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('listings');
                setCurrentIndex(0);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md transition-all ${
                activeTab === 'listings' 
                  ? 'bg-white shadow-sm text-[#1A1A1A] border-b-2 border-[#00B5A7]' 
                  : 'text-muted-foreground'
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="font-medium">Listings</span>
            </button>
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center p-4">
          <EmptyState 
            type="discovery"
            onAction={() => setCurrentIndex(0)}
          />
        </div>
      </div>
    );
  }

  const currentItem = currentData[currentIndex];
  if (!currentItem) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col pb-20">
      {/* Header with Tabs */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-border p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Logo size="lg" variant="default" showText={false} />
            <div>
              <h1 className="text-2xl font-semibold text-[#1A1A1A]">Discover</h1>
              <p className="text-sm text-muted-foreground">Find your perfect match</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={onOpenFilters}
              className="h-8 w-8 p-0"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
            <Badge variant="secondary" className="bg-[#00B5A7]/10 text-[#00B5A7] border-[#00B5A7]/20">
              <div className="w-2 h-2 rounded-full bg-[#00B5A7] mr-1"></div>
              {currentData.length - currentIndex} available
            </Badge>
          </div>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => {
              setActiveTab('roommates');
              setCurrentIndex(0);
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md transition-all ${
              activeTab === 'roommates' 
                ? 'bg-white shadow-sm text-[#1A1A1A] border-b-2 border-[#00B5A7]' 
                : 'text-muted-foreground'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="font-medium">Roommates</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('listings');
              setCurrentIndex(0);
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md transition-all ${
              activeTab === 'listings' 
                ? 'bg-white shadow-sm text-[#1A1A1A] border-b-2 border-[#00B5A7]' 
                : 'text-muted-foreground'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="font-medium">Listings</span>
          </button>
        </div>
      </div>

      {/* Card Stack */}
      <div className="flex-1 p-4 pb-24 flex items-center justify-center">
        <div className="relative w-full max-w-sm">
          {isRoommates ? (
            <Card 
              className={`relative w-full h-[580px] overflow-hidden transition-all duration-300 ease-out shadow-xl border-0 bg-white rounded-3xl ${
                swipeDirection === 'left' ? '-translate-x-full -rotate-12 opacity-0 scale-90' : 
                swipeDirection === 'right' ? 'translate-x-full rotate-12 opacity-0 scale-90' : 'hover:shadow-2xl hover:scale-[1.01] will-change-transform'
              }`}
              style={{
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3), 0 8px 16px -8px rgba(0, 0, 0, 0.2)',
                transform: 'translateZ(0)', // Force hardware acceleration
              }}
            >
              {/* Profile Image */}
              <div className="relative w-full h-3/5 overflow-hidden rounded-t-3xl">
                <ImageWithFallback
                  src={isRoommates ? (currentItem as Profile).image : (currentItem as Listing).images[0]}
                  alt={isRoommates ? (currentItem as Profile).name : (currentItem as Listing).title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
                
                {/* Enhanced Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
                
                {/* Compatibility Score */}
                <Badge 
                  className={`absolute top-6 right-6 px-4 py-2 font-semibold shadow-2xl backdrop-blur-sm border-0 transition-all duration-300 hover:scale-105 ${getCompatibilityColor(isRoommates ? (currentItem as Profile).compatibility : (currentItem as Listing).fitScore)}`}
                  style={{
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {isRoommates ? (currentItem as Profile).compatibility : (currentItem as Listing).fitScore}% Match
                </Badge>

                {/* Enhanced Details Button */}
                <div className="absolute bottom-6 right-6">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="bg-white/90 hover:bg-white text-[#1A1A1A] shadow-xl border-0 backdrop-blur-md rounded-full px-4 py-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                    onClick={() => isRoommates ? onViewProfile(currentItem as Profile) : onViewListing(currentItem as Listing)}
                    style={{
                      backdropFilter: 'blur(12px)',
                    }}
                  >
                    <Info className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </div>

              {/* Profile Info */}
              <div className="p-8 pb-6 space-y-4">
                <div className="space-y-4">
                  <div className="flex items-baseline gap-3">
                    <h2 className="text-3xl font-semibold text-[#1A1A1A] tracking-tight">{isRoommates ? (currentItem as Profile).name : (currentItem as Listing).title}</h2>
                    <span className="text-2xl text-muted-foreground font-light">{isRoommates ? (currentItem as Profile).age : (currentItem as Listing).size}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <User className="w-5 h-5 text-[#00B5A7]" />
                    <span className="font-medium">{isRoommates ? (currentItem as Profile).city : (currentItem as Listing).location}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground"></span>
                    <span>{(currentItem as Profile).university}</span>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="bg-gradient-to-r from-[#00B5A7]/10 to-[#00B5A7]/5 text-[#00B5A7] border-[#00B5A7]/30 px-3 py-1.5 rounded-full font-medium">
                      {isRoommates ? (currentItem as Profile).major : (currentItem as Listing).features[0]}
                    </Badge>
                  </div>
                </div>
                
                {/* Enhanced preview text */}
                <div className="pt-2 bg-gradient-to-r from-[#00B5A7]/5 to-transparent -mx-2 px-2 py-2.5 rounded-xl">
                  <p className="text-sm text-muted-foreground font-medium">
                    💡 Tap "View Details" to discover your compatibility breakdown
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            <div 
              className={`w-full transition-all duration-500 ease-out will-change-transform ${
                swipeDirection === 'left' ? '-translate-x-full rotate-12 opacity-0 scale-95' : 
                swipeDirection === 'right' ? 'translate-x-full -rotate-12 opacity-0 scale-95' : 'hover:scale-[1.02]'
              }`}
              style={{
                transform: 'translateZ(0)', // Force hardware acceleration
              }}
            >
              <ListingCard 
                listing={currentItem as Listing} 
                onViewListing={onViewListing}
              />
            </div>
          )}
        </div>
      </div>

      {/* Tinder-style Action Buttons - Positioned above bottom nav */}
      <div className="fixed bottom-16 left-0 right-0 z-40 pointer-events-none">
        <div className="flex justify-center px-6 pointer-events-auto">
          <div className="flex items-center justify-center gap-6 px-8 py-4 rounded-full bg-white/95 backdrop-blur-xl border border-white/60 shadow-2xl"
               style={{
                 backdropFilter: 'blur(24px) saturate(200%)',
                 background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
                 boxShadow: '0 20px 40px -8px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
               }}>
            
            {/* Pass Button - Red */}
            <Button
              size="sm"
              variant="outline"
              className="w-14 h-14 rounded-full border-2 border-red-100/80 bg-white hover:bg-red-50 hover:border-red-200 hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl group"
              onClick={() => handleSwipe('left')}
              style={{
                transform: 'translateZ(0)',
                willChange: 'transform',
              }}
            >
              <X className="w-6 h-6 text-red-500 group-hover:text-red-600 transition-colors duration-200" />
            </Button>

            {/* Super Like Button - Blue */}
            <Button
              size="sm"
              variant="outline"
              className="w-12 h-12 rounded-full border-2 border-blue-100/80 bg-white hover:bg-blue-50 hover:border-blue-200 hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl group"
              onClick={() => {
                handleSwipe('right');
              }}
              style={{
                transform: 'translateZ(0)',
                willChange: 'transform',
              }}
            >
              <Star className="w-5 h-5 text-blue-500 group-hover:text-blue-600 transition-colors duration-200" />
            </Button>
            
            {/* Like Button - Teal */}
            <Button
              size="sm"
              className="w-14 h-14 rounded-full bg-gradient-to-r from-[#00B5A7] to-[#00A693] hover:from-[#00A693] hover:to-[#008A7A] border-0 hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl text-white group"
              onClick={() => handleSwipe('right')}
              style={{
                transform: 'translateZ(0)',
                willChange: 'transform',
              }}
            >
              <Heart className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}