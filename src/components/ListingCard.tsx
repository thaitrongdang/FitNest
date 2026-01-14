import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Euro, Maximize2, Wifi, Car, Users } from 'lucide-react';

export interface Listing {
  id: number;
  title: string;
  price: number;
  size: number;
  location: string;
  images: string[];
  fitScore: number;
  host: {
    name: string;
    image: string;
    compatibility: number;
  };
  features: string[];
  description: string;
}

interface ListingCardProps {
  listing: Listing;
  onViewListing: (listing: Listing) => void;
}

export function ListingCard({ listing, onViewListing }: ListingCardProps) {
  const getFitScoreColor = (score: number) => {
    if (score >= 85) return 'bg-[#00B5A7] text-white';
    if (score >= 70) return 'bg-[#FFC400] text-[#1A1A1A]';
    return 'bg-gray-400 text-white';
  };

  return (
    <Card 
      className="w-full bg-white shadow-xl border-0 overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-500 ease-out rounded-3xl discover-card hover:scale-[1.02]"
      onClick={() => onViewListing(listing)}
      style={{
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)',
        transform: 'translateZ(0)', // Force hardware acceleration
      }}
    >
      {/* Image Carousel */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-3xl">
        <ImageWithFallback
          src={listing.images[0]}
          alt={listing.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
        
        {/* Enhanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent" />
        
        {/* Fit Score Badge */}
        <Badge 
          className={`absolute top-6 right-6 px-4 py-2 shadow-2xl backdrop-blur-sm border-0 transition-all duration-300 hover:scale-105 ${getFitScoreColor(listing.fitScore)}`}
          style={{
            backdropFilter: 'blur(12px)',
          }}
        >
          {listing.fitScore}% Fit for You
        </Badge>
        
        {/* Enhanced Image Count Indicator */}
        {listing.images.length > 1 && (
          <div className="absolute bottom-6 right-6 bg-black/60 text-white px-3 py-1.5 rounded-full text-sm backdrop-blur-md border border-white/20">
            1/{listing.images.length}
          </div>
        )}
      </div>

      {/* Listing Info */}
      <div className="p-8 space-y-5">
        {/* Price & Size */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">₫</span>
            <span className="text-3xl font-semibold text-[#1A1A1A] tracking-tight">{listing.price.toLocaleString()}</span>
            <span className="text-lg text-muted-foreground font-light">/tháng</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">
            <Maximize2 className="w-4 h-4" />
            <span className="font-medium">{listing.size} m²</span>
          </div>
        </div>

        {/* Title & Location */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-[#1A1A1A] line-clamp-2 leading-tight">{listing.title}</h3>
          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin className="w-5 h-5 text-[#00B5A7]" />
            <span className="font-medium">{listing.location}</span>
          </div>
        </div>

        {/* Enhanced Host Info with Compatibility */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#00B5A7]/5 to-transparent rounded-2xl border border-[#00B5A7]/10">
          <div className="flex items-center gap-4">
            <ImageWithFallback
              src={listing.host.image}
              alt={listing.host.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-md"
            />
            <div>
              <p className="font-semibold text-[#1A1A1A]">{listing.host.name}</p>
              <p className="text-sm text-muted-foreground">Your potential flatmate</p>
            </div>
          </div>
          <Badge className="bg-gradient-to-r from-[#00B5A7] to-[#00A693] text-white px-3 py-1.5 rounded-full font-medium shadow-lg">
            {listing.host.compatibility}% Match
          </Badge>
        </div>

        {/* Enhanced Quick Features */}
        <div className="flex items-center gap-6 pt-2">
          {listing.features.slice(0, 3).map((feature, index) => {
            const getIcon = (feature: string) => {
              if (feature.toLowerCase().includes('wifi')) return <Wifi className="w-4 h-4 text-[#00B5A7]" />;
              if (feature.toLowerCase().includes('parking')) return <Car className="w-4 h-4 text-[#00B5A7]" />;
              if (feature.toLowerCase().includes('shared')) return <Users className="w-4 h-4 text-[#00B5A7]" />;
              return null;
            };
            
            return (
              <div key={index} className="flex items-center gap-2 bg-white/60 px-3 py-2 rounded-full border border-border/30">
                {getIcon(feature)}
                <span className="text-sm font-medium text-muted-foreground">{feature}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}