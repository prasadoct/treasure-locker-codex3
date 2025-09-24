import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Camera as CameraIcon, AlertTriangle, Zap } from "lucide-react";
import treasureChestImage from "@/assets/treasure-chest.jpg";

interface ARCameraScreenProps {
  onBack: () => void;
  onTreasureFound: () => void;
}

export function ARCameraScreen({ onBack, onTreasureFound }: ARCameraScreenProps) {
  const [distance, setDistance] = useState(45); // meters
  const [showTreasure, setShowTreasure] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showSafetyNotice, setShowSafetyNotice] = useState(true);

  // Simulate getting closer to treasure
  useEffect(() => {
    const interval = setInterval(() => {
      setDistance(prev => {
        const newDistance = Math.max(0, prev - 3);
        
        // Show treasure when very close
        if (newDistance <= 5 && !showTreasure) {
          setShowTreasure(true);
          setShowFireworks(true);
          
          // Auto-win after showing treasure
          setTimeout(() => {
            onTreasureFound();
          }, 3000);
        }
        
        return newDistance;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [showTreasure, onTreasureFound]);

  const getProximityLevel = () => {
    if (distance > 30) return { level: 'cold', color: 'bg-blue-500', width: '20%', text: 'Cold' };
    if (distance > 15) return { level: 'warm', color: 'bg-yellow-500', width: '50%', text: 'Warm' };
    if (distance > 8) return { level: 'hot', color: 'bg-orange-500', width: '75%', text: 'Hot' };
    return { level: 'very-hot', color: 'bg-red-500', width: '95%', text: 'Very Hot!' };
  };

  const proximityData = getProximityLevel();

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Simulated Camera Feed Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-black opacity-80" />
      
      {/* Camera Grid Overlay */}
      <div className="absolute inset-0 opacity-30">
        <svg width="40" height="40" className="w-full h-full">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 20h40M20 0v40" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Safety Notice Modal */}
      {showSafetyNotice && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <Card className="w-[90vw] max-w-sm p-6 bg-card/95 backdrop-blur-sm border-orange-500/30">
            <div className="text-center space-y-4">
              <AlertTriangle className="w-12 h-12 text-orange-500 mx-auto" />
              <h3 className="text-lg font-bold text-foreground">Safety First!</h3>
              <p className="text-sm text-muted-foreground">
                Be aware of your surroundings while using AR. 
                Watch for obstacles, traffic, and other hazards.
              </p>
              <Button 
                variant="festive" 
                onClick={() => setShowSafetyNotice(false)}
                className="w-full"
              >
                Got it!
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Header */}
      <div className="relative z-20 flex items-center justify-between p-4 bg-black/50 backdrop-blur-sm">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onBack}
          className="text-white hover:bg-white/20"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        <div className="flex items-center text-white">
          <CameraIcon className="w-5 h-5 mr-2" />
          <span className="font-semibold">AR Treasure Hunt</span>
        </div>
        
        <div className="w-16" />
      </div>

      {/* Hot/Cold Indicator */}
      <div className="relative z-20 mx-4 mt-4">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-white/80">Distance to treasure</span>
            <div className="flex items-center text-white">
              <Zap className="w-4 h-4 mr-1" />
              <span className="font-medium">{proximityData.text}</span>
            </div>
          </div>
          
          <div className="w-full bg-white/20 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-1000 ${proximityData.color}`}
              style={{ width: proximityData.width }}
            />
          </div>
          
          <p className="text-xs text-white/60 mt-2 text-center">
            ~{distance}m away
          </p>
        </div>
      </div>

      {/* AR Treasure Chest */}
      {showTreasure && (
        <div className="absolute inset-0 z-30 flex items-center justify-center">
          <div className="relative animate-bounce">
            <div className="w-32 h-32 relative">
              <img 
                src={treasureChestImage}
                alt="Treasure Chest"
                className="w-full h-full object-cover rounded-lg shadow-2xl ring-4 ring-diwali-gold/50"
              />
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-radial from-diwali-gold/30 via-transparent to-transparent rounded-lg animate-pulse" />
              
              {/* Sparkles */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-diwali-yellow rounded-full animate-ping" />
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-diwali-gold rounded-full animate-ping delay-300" />
              <div className="absolute top-4 -right-4 w-2 h-2 bg-diwali-orange rounded-full animate-ping delay-500" />
            </div>
            
            <p className="text-center mt-4 text-diwali-gold font-bold text-lg animate-pulse">
              🏆 TREASURE FOUND! 🏆
            </p>
          </div>
        </div>
      )}

      {/* Fireworks Animation */}
      {showFireworks && (
        <div className="absolute inset-0 z-20 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-diwali-gold rounded-full animate-ping"
              style={{
                top: `${20 + i * 10}%`,
                left: `${10 + i * 10}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '1s'
              }}
            />
          ))}
          
          {[...Array(6)].map((_, i) => (
            <div
              key={`orange-${i}`}
              className="absolute w-3 h-3 bg-diwali-orange rounded-full animate-bounce"
              style={{
                top: `${30 + i * 8}%`,
                right: `${5 + i * 12}%`,
                animationDelay: `${0.5 + i * 0.3}s`,
                animationDuration: '2s'
              }}
            />
          ))}
        </div>
      )}

      {/* Instructions */}
      {!showTreasure && (
        <div className="absolute bottom-20 left-4 right-4 z-20">
          <Card className="bg-black/50 backdrop-blur-sm border-white/20 p-4">
            <p className="text-white text-center text-sm">
              🔍 Point your camera around to search for the treasure chest. 
              <br />
              Move closer when the indicator turns red!
            </p>
          </Card>
        </div>
      )}

      {/* Camera Controls */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
          <div className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center">
            <CameraIcon className="w-6 h-6 text-black" />
          </div>
        </div>
      </div>
    </div>
  );
}