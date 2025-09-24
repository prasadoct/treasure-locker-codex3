import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Phone, Sparkles, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface RegistrationScreenProps {
  onComplete: (data: { name: string; mobile: string }) => void;
  onBack: () => void;
}

export function RegistrationScreen({ onComplete, onBack }: RegistrationScreenProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    
    if (!mobile.trim()) {
      toast.error("Please enter your mobile number");
      return;
    }
    
    if (mobile.length < 10) {
      toast.error("Please enter a valid mobile number");
      return;
    }
    
    setLoading(true);
    
    // Simulate registration
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Registration successful! 🎉");
    onComplete({ name: name.trim(), mobile: mobile.trim() });
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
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
          <Sparkles className="w-5 h-5 text-primary mr-2" />
          <span className="font-semibold text-foreground">Treasure Locker</span>
        </div>
        
        <div className="w-16" /> {/* Spacer */}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-md bg-card/90 backdrop-blur-sm border-primary/20 shadow-glow">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 w-16 h-16 bg-gradient-festive rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              Player Registration
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Let's get you set up for the treasure hunt!
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-foreground">
                  Full Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 bg-input/50 border-border/50 focus:border-primary"
                  />
                </div>
              </div>

              {/* Mobile Field */}
              <div className="space-y-2">
                <Label htmlFor="mobile" className="text-sm font-medium text-foreground">
                  Mobile Number
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="mobile"
                    type="tel"
                    placeholder="+91 12345 67890"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/[^0-9+\s-]/g, ''))}
                    className="pl-10 bg-input/50 border-border/50 focus:border-primary"
                  />
                </div>
              </div>

              {/* Consent Note */}
              <div className="p-3 bg-muted/30 rounded-lg border border-primary/10">
                <p className="text-xs text-muted-foreground text-center">
                  By entering your number, you agree to receive treasure hunt clues and updates via SMS/WhatsApp. 📱
                </p>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                variant="festive" 
                size="lg" 
                className="w-full"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 mr-2 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Registering...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Start Hunting
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}