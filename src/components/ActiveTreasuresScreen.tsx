import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ArrowLeft, Trophy, Users, MapPin, Sparkles, Gift } from "lucide-react";
import { toast } from "sonner";

interface Treasure {
  id: string;
  title: string;
  description: string;
  sponsor: string;
  participants?: number;
  registered: boolean;
}

interface ActiveTreasuresScreenProps {
  zoneName: string;
  onBack: () => void;
  onTreasureSelect: (treasureId: string) => void;
}

const mockTreasures: Treasure[] = [
  {
    id: "cafe-voucher",
    title: "₹500 Voucher – XYZ Cafe",
    description: "Hidden near MG Road, find the golden statue!",
    sponsor: "XYZ Cafe",
    participants: 42,
    registered: false
  },
  {
    id: "restaurant-dinner",
    title: "Free Dinner @ ABC Restaurant",
    description: "Where the city lights shine brightest at night",
    sponsor: "ABC Restaurant",
    participants: 28,
    registered: false
  },
  {
    id: "shopping-voucher",
    title: "₹1000 Shopping Voucher – Mall Plaza",
    description: "Near the dancing fountains of joy",
    sponsor: "Mall Plaza",
    participants: 67,
    registered: true
  }
];

export function ActiveTreasuresScreen({ zoneName, onBack, onTreasureSelect }: ActiveTreasuresScreenProps) {
  const [treasures, setTreasures] = useState(mockTreasures);
  const [selectedTreasure, setSelectedTreasure] = useState<Treasure | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleRegisterClick = (treasure: Treasure) => {
    if (treasure.registered) {
      onTreasureSelect(treasure.id);
      return;
    }
    
    setSelectedTreasure(treasure);
    setShowConfirmDialog(true);
  };

  const handleConfirmRegistration = () => {
    if (!selectedTreasure) return;
    
    // Update registration status
    setTreasures(prev => prev.map(t => 
      t.id === selectedTreasure.id 
        ? { ...t, registered: true, participants: (t.participants || 0) + 1 }
        : t
    ));
    
    setShowConfirmDialog(false);
    toast.success("Registration successful! 🎉");
    
    // Navigate to treasure clues
    setTimeout(() => {
      onTreasureSelect(selectedTreasure.id);
    }, 1000);
  };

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
          <span className="font-semibold text-foreground text-sm">Zone: {zoneName}</span>
        </div>
        
        <div className="w-16" /> {/* Spacer */}
      </div>

      {/* Zone Header */}
      <div className="p-6 text-center border-b border-border/30">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Active Treasures
        </h1>
        <p className="text-muted-foreground">
          Join treasure hunts and win amazing prizes!
        </p>
      </div>

      {/* Treasures List */}
      <div className="p-4 space-y-4">
        {treasures.length === 0 ? (
          <Card className="p-8 text-center bg-card/70 backdrop-blur-sm">
            <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No treasure hunts running here right now
            </h3>
            <p className="text-muted-foreground text-sm">
              Please check another zone or check back later for new adventures!
            </p>
          </Card>
        ) : (
          treasures.map((treasure) => (
            <Card 
              key={treasure.id}
              className="bg-card/70 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-200"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-bold text-foreground flex items-center">
                      <Trophy className="w-5 h-5 text-accent mr-2" />
                      {treasure.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-2">
                      {treasure.description}
                    </p>
                    <p className="text-xs text-primary mt-1">
                      Sponsored by {treasure.sponsor}
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    {treasure.participants && treasure.participants > 0 && (
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1 text-primary" />
                        <span>{treasure.participants} players hunting</span>
                      </div>
                    )}
                  </div>
                  
                  <Button 
                    variant={treasure.registered ? "glow" : "festive"}
                    size="sm"
                    onClick={() => handleRegisterClick(treasure)}
                  >
                    {treasure.registered ? (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        View Clues
                      </>
                    ) : (
                      "Join Hunt"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Registration Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="w-[95vw] max-w-md bg-card/95 backdrop-blur-sm border-primary/30">
          <DialogHeader>
            <DialogTitle className="text-center flex items-center justify-center">
              <Trophy className="w-6 h-6 text-accent mr-2" />
              Join Treasure Hunt
            </DialogTitle>
            <DialogDescription className="text-center pt-2">
              Register for treasure: <br />
              <span className="font-semibold text-foreground">
                '{selectedTreasure?.title}'
              </span>
              <br />
              <span className="text-sm text-muted-foreground mt-2 block">
                You'll receive clues for this hunt and be notified when you're near the treasure!
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="flex space-x-3 mt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowConfirmDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              variant="festive" 
              onClick={handleConfirmRegistration}
              className="flex-1"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Confirm
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}