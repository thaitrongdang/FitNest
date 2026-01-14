import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Euro, Maximize2, MapPin, User, Wifi, Car, Users, MessageSquare, Star, CheckCircle } from 'lucide-react';
import type { Listing } from './ListingCard';

interface ListingDetailsProps {
  listing: Listing;
  onBack: () => void;
  onViewHostProfile: () => void;
}

export function ListingDetails({ listing, onBack, onViewHostProfile }: ListingDetailsProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getFeatureIcon = (feature: string) => {
    if (feature.toLowerCase().includes('wifi')) return <Wifi className="w-5 h-5" />;
    if (feature.toLowerCase().includes('parking')) return <Car className="w-5 h-5" />;
    if (feature.toLowerCase().includes('shared')) return <Users className="w-5 h-5" />;
    return <CheckCircle className="w-5 h-5" />;
  };

  const getFitScoreColor = (score: number) => {
    if (score >= 85) return 'text-[#00B5A7]';
    if (score >= 70) return 'text-[#FFC400]';
    return 'text-gray-400';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-border p-4 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-semibold text-[#1A1A1A]">Listing Details</h1>
          </div>
        </div>
      </div>

      <div className="space-y-0 pb-24">
        {/* Image Gallery */}
        <div className="relative aspect-[4/3] w-full">
          <ImageWithFallback
            src={listing.images[currentImageIndex]}
            alt={listing.title}
            className="w-full h-full object-cover"
          />
          
          {/* Image Navigation Dots */}
          {listing.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {listing.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
          
          {/* Fit Score Overlay */}
          <div className="absolute top-4 right-4">
            <Badge className="bg-[#00B5A7] text-white px-3 py-1.5 shadow-lg">
              {listing.fitScore}% Fit for You
            </Badge>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 space-y-6">
          {/* Title & Basic Info */}
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold text-[#1A1A1A]">{listing.title}</h1>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{listing.location}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">₫</span>
                <span className="text-3xl font-semibold text-[#1A1A1A]">{listing.price.toLocaleString()}</span>
                <span className="text-muted-foreground">/tháng</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Maximize2 className="w-5 h-5" />
                <span className="text-lg font-medium">{listing.size} m²</span>
              </div>
            </div>
          </div>

          {/* Flatmate Fit Section */}
          <Card className="p-6 bg-gray-50 border-[#00B5A7]/20">
            <h2 className="font-semibold text-[#1A1A1A] mb-4">Flatmate Fit</h2>
            <div 
              className="flex items-center justify-between p-4 bg-white rounded-lg cursor-pointer hover:shadow-md transition-all border border-border/20"
              onClick={onViewHostProfile}
            >
              <div className="flex items-center gap-4">
                <ImageWithFallback
                  src={listing.host.image}
                  alt={listing.host.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-[#1A1A1A]">{listing.host.name}</p>
                  <p className="text-sm text-muted-foreground">Current flatmate & host</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-[#00B5A7]">{listing.host.compatibility}%</span>
                  <span className="text-sm text-muted-foreground">Match</span>
                </div>
                <p className="text-xs text-muted-foreground">Tap for details</p>
              </div>
            </div>
          </Card>

          {/* Description */}
          <div className="space-y-3">
            <h2 className="font-semibold text-[#1A1A1A]">About this place</h2>
            <p className="text-muted-foreground leading-relaxed">{listing.description}</p>
          </div>

          {/* Features & Amenities */}
          <div className="space-y-4">
            <h2 className="font-semibold text-[#1A1A1A]">Features & Amenities</h2>
            <div className="grid grid-cols-1 gap-3">
              {listing.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="text-[#00B5A7]">
                    {getFeatureIcon(feature)}
                  </div>
                  <span className="text-[#1A1A1A]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Host Rating (Mock) */}
          <Card className="p-6 space-y-4">
            <h2 className="font-semibold text-[#1A1A1A]">Host Rating</h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FFC400] text-[#FFC400]" />
                  ))}
                </div>
                <span className="font-medium text-[#1A1A1A]">4.9</span>
                <span className="text-sm text-muted-foreground">(23 reviews)</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Cleanliness</span>
                <span className="font-medium text-[#1A1A1A]">5.0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Communication</span>
                <span className="font-medium text-[#1A1A1A]">4.8</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Location</span>
                <span className="font-medium text-[#1A1A1A]">5.0</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Sticky Footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="text-left">
            <div className="flex items-center gap-1">
              <span className="text-xl">₫</span>
              <span className="text-xl font-semibold text-[#1A1A1A]">{listing.price.toLocaleString()}</span>
              <span className="text-muted-foreground">/tháng</span>
            </div>
          </div>
          <Button 
            size="lg" 
            className="bg-[#00B5A7] hover:bg-[#00B5A7]/90 text-white px-8"
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Contact Host
          </Button>
        </div>
      </div>
    </div>
  );
}