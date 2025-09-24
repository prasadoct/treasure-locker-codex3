// Update this page (the content is just a fallback if you fail to update the page)

import { useState } from "react";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { ConsentModal } from "@/components/ConsentModal";
import { RegistrationScreen } from "@/components/RegistrationScreen";
import { ActiveZonesScreen } from "@/components/ActiveZonesScreen";
import { ActiveTreasuresScreen } from "@/components/ActiveTreasuresScreen";
import { TreasureClueScreen } from "@/components/TreasureClueScreen";
import { ARCameraScreen } from "@/components/ARCameraScreen";
import { WinnerScreen } from "@/components/WinnerScreen";

type Screen = 'welcome' | 'registration' | 'zones' | 'treasures' | 'clues' | 'camera' | 'winner';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [playerData, setPlayerData] = useState<{ name: string; mobile: string } | null>(null);
  const [selectedZone, setSelectedZone] = useState<{ id: string; name: string } | null>(null);
  const [selectedTreasure, setSelectedTreasure] = useState<{ id: string; title: string } | null>(null);

  // Zone names mapping
  const zoneNames: Record<string, string> = {
    'downtown-pune': 'Downtown Pune',
    'mumbai-center': 'Mumbai City Center',
    'bangalore-mg-road': 'Bangalore MG Road',
    'delhi-cp': 'Delhi Connaught Place'
  };

  // Treasure titles mapping
  const treasureTitles: Record<string, string> = {
    'cafe-voucher': '₹500 Voucher – XYZ Cafe',
    'restaurant-dinner': 'Free Dinner @ ABC Restaurant',
    'shopping-voucher': '₹1000 Shopping Voucher – Mall Plaza'
  };

  const handlePlayNow = () => {
    setShowConsentModal(true);
  };

  const handleConsentAccept = () => {
    setShowConsentModal(false);
    setCurrentScreen('registration');
  };

  const handleRegistrationComplete = (data: { name: string; mobile: string }) => {
    setPlayerData(data);
    setCurrentScreen('zones');
  };

  const handleZoneSelect = (zoneId: string) => {
    setSelectedZone({ id: zoneId, name: zoneNames[zoneId] || zoneId });
    setCurrentScreen('treasures');
  };

  const handleTreasureSelect = (treasureId: string) => {
    setSelectedTreasure({ id: treasureId, title: treasureTitles[treasureId] || treasureId });
    setCurrentScreen('clues');
  };

  const handleOpenCamera = () => {
    setCurrentScreen('camera');
  };

  const handleTreasureFound = () => {
    setCurrentScreen('winner');
  };

  const handleBackToZones = () => {
    setSelectedZone(null);
    setSelectedTreasure(null);
    setCurrentScreen('zones');
  };

  const handleBack = () => {
    switch (currentScreen) {
      case 'registration':
        setCurrentScreen('welcome');
        break;
      case 'zones':
        setCurrentScreen('registration');
        break;
      case 'treasures':
        setCurrentScreen('zones');
        break;
      case 'clues':
        setCurrentScreen('treasures');
        break;
      case 'camera':
        setCurrentScreen('clues');
        break;
      default:
        break;
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onPlayNow={handlePlayNow} />;
        
      case 'registration':
        return (
          <RegistrationScreen 
            onComplete={handleRegistrationComplete}
            onBack={handleBack}
          />
        );
        
      case 'zones':
        return (
          <ActiveZonesScreen
            onZoneSelect={handleZoneSelect}
            onBack={handleBack}
            playerName={playerData?.name || 'Player'}
          />
        );
        
      case 'treasures':
        return (
          <ActiveTreasuresScreen
            zoneName={selectedZone?.name || 'Selected Zone'}
            onBack={handleBack}
            onTreasureSelect={handleTreasureSelect}
          />
        );
        
      case 'clues':
        return (
          <TreasureClueScreen
            treasureTitle={selectedTreasure?.title || 'Selected Treasure'}
            onBack={handleBack}
            onOpenCamera={handleOpenCamera}
          />
        );
        
      case 'camera':
        return (
          <ARCameraScreen
            onBack={handleBack}
            onTreasureFound={handleTreasureFound}
          />
        );
        
      case 'winner':
        return (
          <WinnerScreen
            playerName={playerData?.name || 'Player'}
            treasureTitle={selectedTreasure?.title || 'Amazing Prize'}
            couponCode="ABC12345"
            onBackToZones={handleBackToZones}
          />
        );
        
      default:
        return <WelcomeScreen onPlayNow={handlePlayNow} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderScreen()}
      
      <ConsentModal
        open={showConsentModal}
        onClose={() => setShowConsentModal(false)}
        onAccept={handleConsentAccept}
      />
    </div>
  );
};

export default Index;
