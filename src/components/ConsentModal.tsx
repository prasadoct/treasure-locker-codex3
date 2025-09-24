import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Camera, MessageSquare, Shield, X } from "lucide-react";

interface ConsentModalProps {
  open: boolean;
  onClose: () => void;
  onAccept: () => void;
}

export function ConsentModal({ open, onClose, onAccept }: ConsentModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-md bg-card/95 backdrop-blur-sm border-primary/30 shadow-warm">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-foreground flex items-center justify-center">
            <Shield className="w-6 h-6 mr-2 text-primary" />
            Allow Treasure Locker to use your device features
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Permissions List */}
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              To provide the best treasure hunting experience, we need access to:
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30 border border-primary/10">
                <MapPin className="w-5 h-5 mt-0.5 text-secondary flex-shrink-0" />
                <div>
                  <div className="font-medium text-sm text-foreground">Location Access</div>
                  <div className="text-xs text-muted-foreground">
                    To track your proximity to treasures and guide you (uses GPS while you play)
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30 border border-accent/10">
                <Camera className="w-5 h-5 mt-0.5 text-accent flex-shrink-0" />
                <div>
                  <div className="font-medium text-sm text-foreground">Camera Access</div>
                  <div className="text-xs text-muted-foreground">
                    To enable AR view and let you see the treasure chest in the real world
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30 border border-primary/10">
                <MessageSquare className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <div>
                  <div className="font-medium text-sm text-foreground">Messaging Consent</div>
                  <div className="text-xs text-muted-foreground">
                    To send you clues and updates via SMS or WhatsApp
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Assurance */}
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-xs text-center text-muted-foreground">
              <Shield className="w-4 h-4 inline mr-1" />
              Your data will only be used for the treasure hunt experience.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              onClick={onAccept}
              variant="festive" 
              className="w-full"
            >
              Allow & Continue
            </Button>
            
            <Button 
              onClick={onClose}
              variant="outline" 
              className="w-full"
            >
              <X className="w-4 h-4 mr-2" />
              Not Now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}