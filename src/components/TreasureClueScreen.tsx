import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Camera, MapPin, Clock, Zap, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface Clue {
  id: string;
  timestamp: string;
  text: string;
  isProximityClue?: boolean;
}

interface TreasureClueScreenProps {
  treasureTitle: string;
  onBack: () => void;
  onOpenCamera: () => void;
}

const mockClues: Clue[] = [
  {
    id: "1",
    timestamp: "Oct 10, 8:00 AM",
    text: "Find the place where the king's statue greets the sunrise. Look for colors that dance in harmony."
  },
  {
    id: "2", 
    timestamp: "Oct 10, 12:00 PM",
    text: "Where merchants gather and stories are told, seek the spot where old meets gold."
  }
];

export function TreasureClueScreen({ treasureTitle, onBack, onOpenCamera }: TreasureClueScreenProps) {
  const [clues, setClues] = useState<Clue[]>(mockClues);
  const [isNearby, setIsNearby] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [proximityStatus, setProximityStatus] = useState<'far' | 'approaching' | 'nearby' | 'very-close'>('far');

  // Simulate GPS proximity detection
  useEffect(() => {
    const timer = setTimeout(() => {
      // Simulate user getting closer to treasure
      setProximityStatus('approaching');
      toast.info("You're getting closer to the treasure! 🗺️");
      
      setTimeout(() => {
        setProximityStatus('nearby');
        setIsNearby(true);
        setCameraEnabled(true);
        
        // Add proximity clue
        const proximityClue: Clue = {
          id: "proximity",
          timestamp: new Date().toLocaleString(),
          text: "You are very close! 🕵️ Look for where red and yellow meet and take a seat.",
          isProximityClue: true
        };
        
        setClues(prev => [proximityClue, ...prev]);
        toast.success("You're nearby – keep looking! Camera is now active! 📸");
      }, 3000);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const getProximityMessage = () => {
    switch (proximityStatus) {
      case 'approaching':
        return { message: "Getting closer...", color: "text-diwali-orange" };
      case 'nearby':
        return { message: "You're nearby – keep looking!", color: "text-diwali-yellow" };
      case 'very-close':
        return { message: "Almost there! Use the camera!", color: "text-diwali-gold" };
      default:
        return null;
    }
  };

  const proximityInfo = getProximityMessage();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50 bg-card/50">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        <div className="flex items-center">
          <MapPin className="w-5 h-5 text-primary mr-2" />
          <span className="font-semibold text-foreground text-sm">Hunt Status</span>
        </div>
        
        <div className="w-16" /> {/* Spacer */}
      </div>

      {/* Treasure Header */}
      <div className="p-4 border-b border-border/30">
        <h1 className="text-xl font-bold text-foreground mb-2">
          {treasureTitle}
        </h1>
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-primary border-primary/30">
            <Clock className="w-3 h-3 mr-1" />
            Active Hunt
          </Badge>
          {proximityInfo && (
            <div className={`flex items-center text-sm font-medium ${proximityInfo.color}`}>
              <Zap className="w-4 h-4 mr-1" />
              {proximityInfo.message}
            </div>
          )}
        </div>
      </div>

      {/* Proximity Banner */}
      {isNearby && (
        <div className="p-3 bg-gradient-glow text-primary-foreground text-center font-medium">
          <AlertCircle className="w-4 h-4 inline mr-2" />
          You're nearby! Click the Camera button below to find the treasure.
        </div>
      )}

      {/* Clues Feed */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        <h2 className="text-lg font-semibold text-foreground mb-4">Clues & Hints</h2>
        
        {clues.length === 0 ? (
          <Card className="p-6 text-center bg-card/70 backdrop-blur-sm">
            <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">
              Clues will appear here once the hunt starts.
            </p>
          </Card>
        ) : (
          clues.map((clue) => (
            <Card 
              key={clue.id}
              className={`bg-card/70 backdrop-blur-sm transition-all duration-300 ${
                clue.isProximityClue 
                  ? 'border-primary/50 shadow-glow bg-gradient-to-r from-card/90 to-primary/10' 
                  : 'border-border/50'
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Clue {clue.id === 'proximity' ? '- Proximity Alert' : clue.id}
                  </CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {clue.timestamp}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className={`text-sm leading-relaxed ${
                  clue.isProximityClue ? 'text-foreground font-medium' : 'text-muted-foreground'
                }`}>
                  {clue.text}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Camera Button */}
      <div className="p-4 border-t border-border/30 bg-card/30">
        <Button 
          variant={cameraEnabled ? "festive" : "outline"}
          size="lg"
          className="w-full"
          onClick={onOpenCamera}
          disabled={!cameraEnabled}
        >
          <Camera className="w-5 h-5 mr-2" />
          {cameraEnabled ? "Open Camera" : "Get closer to use camera"}
        </Button>
        
        {!cameraEnabled && (
          <p className="text-xs text-muted-foreground text-center mt-2">
            📍 Move closer to the treasure location to activate the camera
          </p>
        )}
      </div>
    </div>
  );
}