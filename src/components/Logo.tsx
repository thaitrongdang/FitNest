import React from 'react';
import { Sparkles } from 'lucide-react';
import newLogo from '../assets/Logo.png';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'white' | 'minimal';
  showText?: boolean;
  className?: string;
}

export function Logo({ size = 'md', variant = 'default', showText = true, className = '' }: LogoProps) {
  const sizeClasses = {
    sm: {
      container: 'w-6 h-6',
      text: 'text-sm',
      sparkle: 'w-2 h-2'
    },
    md: {
      container: 'w-8 h-8',
      text: 'text-base',
      sparkle: 'w-2.5 h-2.5'
    },
    lg: {
      container: 'w-10 h-10',
      text: 'text-lg',
      sparkle: 'w-3 h-3'
    },
    xl: {
      container: 'w-12 h-12',
      text: 'text-xl',
      sparkle: 'w-3 h-3'
    }
  };

  const sizes = sizeClasses[size];

  const getContainerClasses = () => {
    const base = `${sizes.container} rounded-xl flex items-center justify-center relative`;
    
    switch (variant) {
      case 'white':
        return `${base} bg-white shadow-sm`;
      case 'minimal':
        return `${base} bg-transparent`;
      default:
        return `${base} bg-gradient-to-br from-[#3B82F6] to-[#2563EB]`;
    }
  };

  const getIconColor = () => {
    switch (variant) {
      case 'white':
        return '#3B82F6';
      case 'minimal':
        return '#3B82F6';
      default:
        return 'white';
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'white':
        return 'text-[#1A1A1A]';
      case 'minimal':
        return 'text-[#1A1A1A]';
      default:
        return 'text-[#1A1A1A]';
    }
  };

  // Custom house-based logo SVG
  const HouseLogo = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      {/* House base */}
      <path 
        d="M4 14h16v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6z" 
        fill={getIconColor()} 
        opacity="0.8"
      />
      {/* House roof */}
      <path 
        d="M12 3l-10 6h20L12 3z" 
        fill={getIconColor()}
      />
      {/* Connection hearts representing roommates */}
      <circle cx="9" cy="17" r="1" fill={getIconColor()} opacity="0.9" />
      <circle cx="15" cy="17" r="1" fill={getIconColor()} opacity="0.9" />
      {/* Door */}
      <rect x="11" y="16" width="2" height="4" rx="1" fill={variant === 'default' ? '#00A396' : 'white'} opacity="0.6" />
    </svg>
  );

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={getContainerClasses()}>
        <img src={newLogo} alt="FitNest" className="w-full h-full object-contain" />
        {/* AI Sparkle indicator */}
        {variant !== 'minimal' && (
          <Sparkles className={`${sizes.sparkle} absolute -top-1 -right-1 opacity-80`} 
            style={{ color: getIconColor() }} />
        )}
      </div>
      
      {showText && (
        <div className="flex flex-col">
          <span className={`font-semibold ${getTextColor()} ${sizes.text} leading-none`}>
            FitNest
          </span>
          {(size === 'lg' || size === 'xl') && (
            <span className="text-xs text-muted-foreground leading-none">
              Find your perfect match
            </span>
          )}
        </div>
      )}
    </div>
  );
}