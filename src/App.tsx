import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { OnboardingQuestionnaire } from './components/OnboardingQuestionnaire';
import { MatchDiscovery } from './components/MatchDiscovery';
import { ProfileDetails } from './components/ProfileDetails';
import { ListingDetails } from './components/ListingDetails';
import { MatchesScreen } from './components/MatchesScreen';
import { ChatListScreen } from './components/ChatListScreen';
import { ChatScreen } from './components/ChatScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { BottomNavigation } from './components/BottomNavigation';
import { SettingsScreen } from './components/SettingsScreen';
import { HelpScreen } from './components/HelpScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { FiltersScreen } from './components/FiltersScreen';
import type { Listing } from './components/ListingCard';

type Screen = 'landing' | 'onboarding' | 'discover' | 'matches' | 'chat-list' | 'chat' | 'profile-view' | 'listing-view' | 'profile' | 'edit-profile' | 'settings' | 'help' | 'notifications' | 'filters';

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

interface ChatUser {
  id: number;
  name: string;
  image: string;
  isOnline: boolean;
  lastSeen?: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [selectedChatUser, setSelectedChatUser] = useState<ChatUser | null>(null);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);
  const [isAssessmentComplete, setIsAssessmentComplete] = useState(false);
  const [filters, setFilters] = useState<any>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, any>>({});

  const handleSignIn = () => {
    setIsSignedIn(true);
    setCurrentScreen('onboarding');
  };


  const handleOnboardingComplete = (answers: Record<number, any>) => {
    setUserAnswers(answers);
    setIsOnboardingComplete(true);
    setIsAssessmentComplete(true);
    setCurrentScreen('discover');
  };

  const handleSkipAssessment = () => {
    setIsOnboardingComplete(true);
    setIsAssessmentComplete(false);
    setCurrentScreen('discover');
  };

  const handleTabChange = (tab: string) => {
    switch (tab) {
      case 'discover':
        setCurrentScreen('discover');
        break;
      case 'matches':
        setCurrentScreen('matches');
        break;
      case 'chat':
        setCurrentScreen('chat-list');
        break;
      case 'profile':
        setCurrentScreen('profile');
        break;
    }
  };

  const handleViewProfile = (profile: Profile) => {
    setSelectedProfile(profile);
    setCurrentScreen('profile-view');
  };

  const handleViewListing = (listing: Listing) => {
    setSelectedListing(listing);
    setCurrentScreen('listing-view');
  };

  const handleBackToDiscover = () => {
    setSelectedProfile(null);
    setSelectedListing(null);
    setCurrentScreen('discover');
  };

  const handleBackToMatches = () => {
    setSelectedProfile(null);
    setCurrentScreen('matches');
  };

  const handleStartChat = (match: any) => {
    const chatUser: ChatUser = {
      id: match.id,
      name: match.name,
      image: match.image,
      isOnline: match.isOnline || false,
      lastSeen: match.lastSeen
    };
    setSelectedChatUser(chatUser);
    setCurrentScreen('chat');
  };

  const handleOpenChat = (chat: any) => {
    const chatUser: ChatUser = {
      id: chat.id,
      name: chat.name,
      image: chat.image,
      isOnline: chat.isOnline,
      lastSeen: chat.lastSeen
    };
    setSelectedChatUser(chatUser);
    setCurrentScreen('chat');
  };

  const handleBackToChatList = () => {
    setSelectedChatUser(null);
    setCurrentScreen('chat-list');
  };

  const handleEditProfile = () => {
    setCurrentScreen('edit-profile');
  };

  const handleOpenSettings = () => {
    setCurrentScreen('settings');
  };

  const handleOpenHelp = () => {
    setCurrentScreen('help');
  };

  const handleOpenNotifications = () => {
    setCurrentScreen('notifications');
  };

  const handleOpenFilters = () => {
    setCurrentScreen('filters');
  };

  const handleLogout = () => {
    setIsSignedIn(false);
    setIsOnboardingComplete(false);
    setIsAssessmentComplete(false);
    setCurrentScreen('landing');
  };

  const handleApplyFilters = (newFilters: any) => {
    setFilters(newFilters);
  };

  const handleBackToMain = () => {
    setCurrentScreen('profile');
  };

  // Show landing page if not signed in
  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-background">
        <LandingPage onSignIn={handleSignIn} />
      </div>
    );
  }

  // Show onboarding if signed in but not completed
  if (!isOnboardingComplete) {
    return (
      <div className="min-h-screen bg-background">
        <OnboardingQuestionnaire 
          onComplete={handleOnboardingComplete}
          onSkip={handleSkipAssessment}
          userAnswers={userAnswers}
          setUserAnswers={setUserAnswers}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === 'discover' && (
        <MatchDiscovery 
          onViewProfile={handleViewProfile}
          onViewListing={handleViewListing}
          onOpenFilters={handleOpenFilters}
          showAssessmentReminder={!isAssessmentComplete}
        />
      )}
      
      {currentScreen === 'matches' && (
        <MatchesScreen 
          onViewProfile={handleViewProfile}
          onStartChat={handleStartChat}
          userAnswers={userAnswers}
        />
      )}

      {currentScreen === 'chat-list' && (
        <ChatListScreen onOpenChat={handleOpenChat} />
      )}

      {currentScreen === 'chat' && selectedChatUser && (
        <ChatScreen 
          user={selectedChatUser}
          onBack={handleBackToChatList}
        />
      )}

      {currentScreen === 'profile' && (
        <ProfileScreen 
          onEditProfile={handleEditProfile}
          onOpenSettings={handleOpenSettings}
          onOpenHelp={handleOpenHelp}
          onOpenNotifications={handleOpenNotifications}
          onLogout={handleLogout}   // ⭐ DÒNG DUY NHẤT CẦN THÊM
        />
      )}
      
      {currentScreen === 'profile-view' && selectedProfile && (
        <ProfileDetails 
          profile={selectedProfile} 
          onBack={handleBackToDiscover}
        />
      )}

      {currentScreen === 'listing-view' && selectedListing && (
        <ListingDetails 
          listing={selectedListing} 
          onBack={handleBackToDiscover}
          onViewHostProfile={() => {
            // Mock converting listing host to profile format
            const hostProfile: Profile = {
              id: selectedListing.host.name === 'Anna Schmidt' ? 1 : 2,
              name: selectedListing.host.name,
              age: selectedListing.host.name === 'Anna Schmidt' ? 22 : 24,
              city: 'Munich',
              university: selectedListing.host.name === 'Anna Schmidt' ? 'TUM' : 'LMU',
              image: selectedListing.host.image,
              compatibility: selectedListing.host.compatibility,
              major: selectedListing.host.name === 'Anna Schmidt' ? 'Computer Science' : 'Business'
            };
            setSelectedProfile(hostProfile);
            setCurrentScreen('profile-view');
          }}
        />
      )}

      {currentScreen === 'settings' && (
        <SettingsScreen 
          onBack={handleBackToMain}
          onLogout={handleLogout}
        />
      )}

      {currentScreen === 'help' && (
        <HelpScreen onBack={handleBackToMain} />
      )}

      {currentScreen === 'notifications' && (
        <NotificationsScreen onBack={handleBackToMain} />
      )}

      {currentScreen === 'filters' && (
        <FiltersScreen 
          onBack={handleBackToDiscover}
          onApplyFilters={handleApplyFilters}
        />
      )}

      {/* Bottom Navigation - Hide on specific screens */}
      {!['chat', 'profile-view', 'listing-view', 'edit-profile', 'settings', 'help', 'notifications', 'filters'].includes(currentScreen) && (
        <BottomNavigation 
          activeTab={
            currentScreen === 'discover' ? 'discover' :
            currentScreen === 'matches' ? 'matches' :
            currentScreen === 'chat-list' ? 'chat' :
            currentScreen === 'profile' ? 'profile' : 'discover'
          }
          onTabChange={handleTabChange}
        />
      )}
    </div>
  );
}