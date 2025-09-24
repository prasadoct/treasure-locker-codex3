import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, MapPin, Camera, MessageSquare, Trophy } from "lucide-react";
import heroImage from "@/assets/diwali-hero.jpg";

interface WelcomeScreenProps {
  onPlayNow: () => void;
}

export function WelcomeScreen({ onPlayNow }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Hero Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Floating Diya Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-8 w-3 h-3 bg-diwali-gold rounded-full animate-pulse" />
        <div className="absolute top-32 right-12 w-2 h-2 bg-diwali-orange rounded-full animate-pulse delay-300" />
        <div className="absolute top-48 left-16 w-4 h-4 bg-diwali-yellow rounded-full animate-pulse delay-500" />
        <div className="absolute bottom-32 right-8 w-3 h-3 bg-diwali-red rounded-full animate-pulse delay-700" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="text-primary w-8 h-8 mr-2" />
            <h1 className="text-4xl font-bold bg-gradient-festive bg-clip-text text-transparent">
              Treasure Locker
            </h1>
            <Sparkles className="text-primary w-8 h-8 ml-2" />
          </div>
          
          <div className="bg-gradient-warm bg-clip-text text-transparent text-xl font-semibold mb-2">
            Diwali Treasure Hunt
          </div>
          
          <p className="text-muted-foreground text-lg">
            🪔 Welcome to the Festival of Lights Adventure! 🪔
          </p>
        </div>

        {/* Main Content Card */}
        <Card className="w-full max-w-md p-6 bg-card/90 backdrop-blur-sm border-primary/20 shadow-glow">
          <div className="space-y-6">
            {/* Game Description */}
            <div className="text-center">
              <div className="text-2xl mb-4">🏆</div>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Join Our Diwali Treasure Hunt!
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Solve clues, visit locations, and find the hidden treasure chest to win real prizes. 
                Experience the magic of Diwali while discovering amazing rewards!
              </p>
            </div>

            {/* Permissions Information */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground flex items-center">
                <Trophy className="w-4 h-4 mr-2 text-primary" />
                How it works:
              </h3>
              
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-secondary flex-shrink-0" />
                  <span>Uses your location to know when you're near a treasure</span>
                </div>
                
                <div className="flex items-start space-x-2">
                  <Camera className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                  <span>Uses your camera for AR to reveal the treasure</span>
                </div>
                
                <div className="flex items-start space-x-2">
                  <MessageSquare className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Sends clues via SMS/WhatsApp so you don't miss updates</span>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground text-center mt-4 p-2 bg-muted/50 rounded-md">
                🔒 We respect your privacy – these permissions are only used for the game experience.
              </p>
            </div>

            {/* Play Now Button */}
            <Button 
              onClick={onPlayNow}
              variant="festive" 
              size="lg" 
              className="w-full"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Hunt
              <Trophy className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </Card>

        {/* Footer Text */}
        <p className="text-center text-xs text-muted-foreground mt-6 max-w-sm">
          Join thousands of players in this festive adventure. 
          <br />
          Happy Diwali! 🎆✨
        </p>
      </div>
    </div>
  );
}