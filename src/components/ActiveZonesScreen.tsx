import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MapPin, Users, Trophy, ChevronRight, Sparkles } from "lucide-react";

interface Zone {
  id: string;
  name: string;
  participants: number;
  treasures: number;
  winners: number;
}

interface ActiveZonesScreenProps {
  onZoneSelect: (zoneId: string) => void;
  onBack: () => void;
  playerName: string;
}

const mockZones: Zone[] = [
  {
    id: "downtown-pune",
    name: "Downtown Pune",
    participants: 128,
    treasures: 3,
    winners: 5
  },
  {
    id: "mumbai-center",
    name: "Mumbai City Center",
    participants: 245,
    treasures: 5,
    winners: 12
  },
  {
    id: "bangalore-mg-road",
    name: "Bangalore MG Road",
    participants: 89,
    treasures: 2,
    winners: 3
  },
  {
    id: "delhi-cp",
    name: "Delhi Connaught Place",
    participants: 167,
    treasures: 4,
    winners: 8
  }
];

export function ActiveZonesScreen({ onZoneSelect, onBack, playerName }: ActiveZonesScreenProps) {
  return (
    <div className="min-h-screen bg-background">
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
          <span className="font-semibold text-foreground">Active Zones</span>
        </div>
        
        <div className="w-16" /> {/* Spacer */}
      </div>

      {/* Welcome Section */}
      <div className="p-6 text-center border-b border-border/30">
        <div className="flex items-center justify-center mb-3">
          <Sparkles className="w-6 h-6 text-primary mr-2" />
          <h1 className="text-2xl font-bold text-foreground">
            Welcome, {playerName}!
          </h1>
          <Sparkles className="w-6 h-6 text-primary ml-2" />
        </div>
        <p className="text-muted-foreground">
          Choose a zone to start your treasure hunting adventure
        </p>
      </div>

      {/* Zones List */}
      <div className="p-4 space-y-4">
        {mockZones.map((zone) => (
          <Card 
            key={zone.id}
            className="cursor-pointer transition-all duration-200 hover:shadow-warm border-border/50 hover:border-primary/30 bg-card/70 backdrop-blur-sm"
            onClick={() => onZoneSelect(zone.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <MapPin className="w-5 h-5 text-secondary mr-2" />
                    <h3 className="text-lg font-semibold text-foreground">
                      {zone.name}
                    </h3>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    {zone.participants > 0 && (
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1 text-primary" />
                        <span>{zone.participants} players</span>
                      </div>
                    )}
                    
                    {zone.treasures > 0 && (
                      <div className="flex items-center">
                        <Trophy className="w-4 h-4 mr-1 text-accent" />
                        <span>{zone.treasures} treasures</span>
                      </div>
                    )}
                    
                    {zone.winners > 0 && (
                      <div className="flex items-center">
                        <Sparkles className="w-4 h-4 mr-1 text-diwali-yellow" />
                        <span>{zone.winners} winners</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-6 text-center">
        <p className="text-xs text-muted-foreground">
          🎆 You can join multiple zones and hunt for treasures across different locations! 🎆
        </p>
      </div>
    </div>
  );
}