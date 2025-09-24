import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Gift, MapPin, Calendar, Copy, ExternalLink, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface WinnerScreenProps {
  playerName: string;
  treasureTitle: string;
  couponCode: string;
  onBackToZones: () => void;
}

export function WinnerScreen({ playerName, treasureTitle, couponCode, onBackToZones }: WinnerScreenProps) {
  const sponsorName = "XYZ Cafe";
  const sponsorAddress = "123 Main Street, Pune, Maharashtra 411001";
  const expiryDate = "Nov 30, 2025";

  const handleCopyCode = () => {
    navigator.clipboard.writeText(couponCode);
    toast.success("Coupon code copied! 📋");
  };

  const handleOpenMap = () => {
    const encodedAddress = encodeURIComponent(sponsorAddress);
    window.open(`https://maps.google.com/?q=${encodedAddress}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
        
        {/* Floating celebration elements */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bounce"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          >
            <div className={`w-2 h-2 rounded-full ${
              i % 3 === 0 ? 'bg-diwali-gold' : 
              i % 3 === 1 ? 'bg-diwali-orange' : 'bg-diwali-yellow'
            } opacity-60`} />
          </div>
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        {/* Celebration Header */}
        <div className="text-center mb-8">
          <div className="mb-4 relative">
            <Trophy className="w-20 h-20 text-diwali-gold mx-auto animate-pulse" />
            <div className="absolute -top-2 -right-2">
              <Sparkles className="w-8 h-8 text-diwali-yellow animate-spin" />
            </div>
            <div className="absolute -bottom-2 -left-2">
              <Sparkles className="w-6 h-6 text-diwali-orange animate-bounce" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold mb-2 bg-gradient-festive bg-clip-text text-transparent">
            Congratulations!
          </h1>
          
          <p className="text-2xl font-semibold text-foreground mb-2">
            {playerName}
          </p>
          
          <div className="text-xl text-muted-foreground">
            🎉 You found the treasure! 🎉
          </div>
        </div>

        {/* Prize Card */}
        <Card className="w-full max-w-md bg-card/90 backdrop-blur-sm border-primary/30 shadow-glow mb-6">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-3 w-16 h-16 bg-gradient-warm rounded-full flex items-center justify-center">
              <Gift className="w-8 h-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-xl font-bold text-foreground">
              Your Prize
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Prize Details */}
            <div className="text-center p-4 bg-gradient-glow/10 rounded-lg border border-primary/20">
              <h3 className="text-lg font-bold text-foreground mb-2">
                {treasureTitle}
              </h3>
              <p className="text-sm text-muted-foreground">
                Sponsored by {sponsorName}
              </p>
            </div>

            {/* Coupon Code */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Your Coupon Code:</h4>
              <div className="flex items-center space-x-2">
                <div className="flex-1 p-3 bg-muted/50 rounded-md border border-primary/20 font-mono text-center text-lg font-bold text-foreground">
                  {couponCode}
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleCopyCode}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Redemption Info */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">How to Redeem:</h4>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-secondary flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">{sponsorName}</p>
                    <p className="text-muted-foreground">{sponsorAddress}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-accent flex-shrink-0" />
                  <div>
                    <span className="text-muted-foreground">Valid until: </span>
                    <Badge variant="outline" className="text-accent border-accent/30">
                      {expiryDate}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-xs text-muted-foreground text-center">
                  💡 Show this code to the staff at {sponsorName} to redeem your prize
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                variant="festive" 
                className="w-full"
                onClick={handleOpenMap}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in Maps
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={onBackToZones}
              >
                Find More Treasures
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer Message */}
        <div className="text-center space-y-2">
          <p className="text-muted-foreground text-sm">
            🪔 Thank you for celebrating Diwali with us! 🪔
          </p>
          <p className="text-xs text-muted-foreground">
            Share your adventure with friends and family!
          </p>
        </div>
      </div>
    </div>
  );
}