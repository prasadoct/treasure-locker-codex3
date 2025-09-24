# Treasure Locker – Diwali Treasure Hunt Mobile UI Requirements

Treasure Locker is a mobile web app for a Diwali-themed treasure hunt game. It guides users from onboarding and registration through selecting a hunt zone, following location-based clues, and using augmented reality (AR) to find hidden “treasures” in the real world. The UI should be mobile-optimized, touch-friendly, vertical scrolling, and festive yet modern.

---

## Screens & Flows

### 1. Welcome Screen (Introduction & Instructions)
- Festive header: “Welcome to Treasure Locker!” with Diwali-themed visuals (diyas, rangoli, fireworks).
- Instructions text: brief explanation of the game (“Solve clues, visit locations, win prizes”).
- Permissions notice: why GPS, camera, and messaging are required.
- **Play Now** button: large, festive, clear call-to-action.

---

### 2. Unified Consent Modal
- Title: “Allow Treasure Locker to use your device features”.
- Requests:
  - Location Access (GPS proximity to treasures).
  - Camera Access (AR treasure view).
  - Messaging Consent (send clues via SMS/WhatsApp).
- Privacy assurance: “Data only used for game”.
- Action buttons: “Allow & Continue” vs. “Not Now”.

---

### 3. Registration Screen
- Header: “Player Registration”.
- Fields:
  - Name
  - Mobile Number (with note: “You agree to receive clues via SMS/WhatsApp”).
- Submit button: “Start Hunting”.
- Phase II: OTP verification planned.
- Phase III: Multi-language support.

---

### 4. Active Zones Screen
- Title: “Active Zones”.
- List of zones with:
  - Zone Name
  - Participants count
  - Active Treasures
  - Winners so far
- Hide metrics if count = 0.
- Empty state: “Treasure hunts coming soon!”

---

### 5. Active Treasures Screen
- Header: “Zone: [Name]”.
- List of treasures:
  - Title (e.g., “₹500 Voucher – XYZ Cafe”).
  - Optional tagline.
  - Register button per treasure.
- Register confirmation dialog: “You’ll receive clues for this hunt.”
- Empty state: “No treasure hunts running here right now.”

---

### 6. Treasure Clue Screen
- Header with treasure title.
- Clue feed: timestamp + clue text.
- Proximity alerts (GPS-based):
  - Nearby (within ~100m): special hint appears.
  - Moving away: alert shown.
- **Camera Button**: launches AR mode (enabled only when nearby).
- External re-engagement: WhatsApp/SMS with direct camera link.

---

### 7. AR Camera Screen
- Camera feed with AR overlay.
- Hot/Cold indicator: distance/proximity feedback.
- Safety notice: “Be aware of surroundings”.
- AR treasure chest appears within ~5m of location.
- Fireworks animation when found.
- Optional capture/photo button.

---

### 8. Winner Confirmation & Reward Screen
- Celebratory message: “Congratulations [PlayerName]!”.
- Prize details (voucher, sponsor logo).
- Coupon code (copyable).
- Redemption info: venue address, map link, expiry.
- Sponsor notified in backend.
- Done button: return to zones/treasures.

---

### 9. Daily Notifications & Updates
- Morning clue drop (8 AM).
- Evening roundup (5 PM).
- Sent via SMS/WhatsApp with deep linking to app.

---

## Design & Theme Considerations
- Vibrant Diwali palette: gold, orange, red, purple.
- Subtle festive imagery: diyas, rangoli, fireworks.
- Clean layout with ample whitespace.
- Mobile-first, responsive, performant.
- Consistent UI components (cards, buttons).
- Feedback for interactions (highlight taps, button states).

---

## Future Enhancements
- **Phase II**: OTP verification, explainer video, sponsor redemption tracking.
- **Phase III**: Multi-language support.
- Additional treasure mechanics (quizzes, multi-step AR).
- Scalability: filters for many zones/treasures, infinite scroll.

---
