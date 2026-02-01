# 🎨 Visual Design Preview

## What Your Website Will Look Like

### 🖥️ Desktop View (1920x1080)

```
┌────────────────────────────────────────────────────────────────┐
│  🌄 FIXED BACKGROUND IMAGE (anchor at elegant event)          │
│  Dark overlay (65% black) over entire background              │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  [Glassmorphism Navbar - Frosted glass effect]          │  │
│  │  The Voice  |  Home  About  Services  Gallery  Book Now │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│                      [Scroll down icon ↓]                      │
│                                                                 │
│                 ┌─────────────────────────┐                    │
│                 │   THE VOICE             │                    │
│                 │   (Gold gradient text)  │                    │
│                 │                          │                    │
│                 │   of Your Celebration   │                    │
│                 │   (White text)          │                    │
│                 │                          │                    │
│                 │   [Elegant description] │                    │
│                 │                          │                    │
│                 │  [Book Event] [Learn]   │                    │
│                 │   (Gold btn) (Glass)    │                    │
│                 └─────────────────────────┘                    │
│                                                                 │
│                      ─── Gold Line ───                         │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
                    ↓ Scroll (background stays fixed)
```

---

### 📱 Mobile View (375x812 - iPhone)

```
┌────────────────────┐
│ 🌄 BG IMAGE        │
│ ┌────────────────┐ │
│ │ ☰  The Voice  │ │ ← Glassmorphism
│ └────────────────┘ │
│                    │
│    THE VOICE       │
│   (Gold Text)      │
│                    │
│  of Your          │
│  Celebration      │
│                    │
│  [Description]    │
│                    │
│  [Book Event]     │
│  [Learn More]     │
│                    │
│  ──── ──── ────   │
│                    │
└────────────────────┘
        ↓ Scroll
```

---

## 🎨 Section Breakdown

### 1. Hero Section
**Visual**: 
- Full viewport height
- Centered content
- Large typography (80px+ on desktop)
- Gold gradient on "The Voice"
- White elegant subheading
- Two CTA buttons (gold primary, glass secondary)
- Decorative gold line

**Effect**: 
- Fade in on page load
- Text appears from bottom
- Buttons scale on hover

---

### 2. About Section
**Visual**:
```
┌────────────────────────────────────────────┐
│  🌄 BACKGROUND (still fixed, still visible) │
│  ┌─────────────────────────────────────┐   │
│  │ [Glassmorphism Card - Light blur]   │   │
│  │                                      │   │
│  │  ABOUT ME (Gold gradient heading)   │   │
│  │  ─── (Gold line)                     │   │
│  │                                      │   │
│  │  [Elegant paragraphs of text]       │   │
│  │  [Your story and experience]        │   │
│  │                                      │   │
│  │  ┌────────┬────────┬────────┐       │   │
│  │  │ 500+   │  10+   │ 100%   │       │   │
│  │  │Events  │ Years  │Satisfied│      │   │
│  │  └────────┴────────┴────────┘       │   │
│  └─────────────────────────────────────┘   │
└────────────────────────────────────────────┘
```

**Effect**:
- Card fades in when scrolled into view
- Stats animate counting up
- Background visible through card (glassmorphism)

---

### 3. Services Section
**Visual**:
```
┌────────────────────────────────────────────────────────┐
│  🌄 BACKGROUND (fixed)                                  │
│                                                         │
│       SERVICES (Gold gradient heading)                 │
│       ──── (Gold line) ────                            │
│       [Subtitle text]                                  │
│                                                         │
│  ┌────────┐  ┌────────┐  ┌────────┐                   │
│  │ 💍     │  │ 🎉     │  │ 💼     │                   │
│  │Wedding │  │Recep-  │  │Corpo-  │                   │
│  │Cere-   │  │tion    │  │rate    │                   │
│  │monies  │  │Hosting │  │Events  │                   │
│  │        │  │        │  │        │                   │
│  │[Desc]  │  │[Desc]  │  │[Desc]  │                   │
│  └────────┘  └────────┘  └────────┘                   │
│                                                         │
│  ┌────────┐  ┌────────┐  ┌────────┐                   │
│  │ 💖     │  │ 🎭     │  │ ✨     │                   │
│  │Engage- │  │Cultural│  │Custom  │                   │
│  │ment    │  │Events  │  │Packages│                   │
│  │[Desc]  │  │[Desc]  │  │[Desc]  │                   │
│  └────────┘  └────────┘  └────────┘                   │
│                                                         │
│           [Book Your Date Button]                      │
└────────────────────────────────────────────────────────┘
```

**Effect**:
- Each card fades in sequentially
- Cards lift up (translateY -10px) on hover
- Background visible through dark glass cards

---

### 4. Gallery Section
**Visual**:
```
┌──────────────────────────────────────────────────┐
│  🌄 BACKGROUND                                    │
│                                                   │
│       GALLERY (Gold gradient)                    │
│       ──── (Gold line) ────                      │
│       [Subtitle]                                 │
│                                                   │
│  ┌────┐ ┌────┐ ┌────┐                           │
│  │img1│ │img2│ │img3│  (3 columns on desktop)   │
│  │    │ │    │ │    │                            │
│  └────┘ └────┘ └────┘                           │
│                                                   │
│  ┌────┐ ┌────┐ ┌────┐                           │
│  │img4│ │img5│ │img6│                            │
│  └────┘ └────┘ └────┘                           │
│                                                   │
│  ┌────┐ ┌────┐ ┌────┐                           │
│  │img7│ │img8│ │img9│                            │
│  └────┘ └────┘ └────┘                           │
│                                                   │
└──────────────────────────────────────────────────┘

[Click any image] → Opens lightbox modal:
┌──────────────────────────────────────────────────┐
│ ████████████████████████████████████████ (Black) │
│                                              [×]  │
│                                                   │
│           ┌─────────────────┐                    │
│           │                  │                    │
│           │   Full size     │                    │
│           │   image         │                    │
│           │                  │                    │
│           └─────────────────┘                    │
│                                                   │
└──────────────────────────────────────────────────┘
```

**Effect**:
- Images zoom in (scale 1.05) on hover
- Click opens fullscreen lightbox
- Lightbox has close button and dark backdrop

---

### 5. Booking Section (CRITICAL)
**Visual**:
```
┌────────────────────────────────────────────────────┐
│  🌄 BACKGROUND                                      │
│                                                     │
│       BOOK YOUR EVENT (Gold gradient)              │
│       ──── (Gold line) ────                        │
│       [Descriptive text]                           │
│                                                     │
│  ┌────────────────────────────────────────────┐   │
│  │ [Glassmorphism Form Card]                  │   │
│  │                                             │   │
│  │  Your Name *                                │   │
│  │  [________________]                         │   │
│  │                                             │   │
│  │  Email *          Phone *                   │   │
│  │  [_________]      [_________]               │   │
│  │                                             │   │
│  │  Event Date *     Event Type                │   │
│  │  [_________]      [▼ Wedding]               │   │
│  │  ✅ Date is available!                      │   │
│  │                                             │   │
│  │  Venue *                                    │   │
│  │  [_____________________________]            │   │
│  │                                             │   │
│  │  Additional Information                     │   │
│  │  [_____________________________]            │   │
│  │  [_____________________________]            │   │
│  │                                             │   │
│  │  [Submit Booking Request]                   │   │
│  │  (Gold button, full width)                  │   │
│  └────────────────────────────────────────────┘   │
│                                                     │
│  Prefer to reach out directly?                     │
│  📧 email@example.com | 📞 +1234567890             │
│                                                     │
└────────────────────────────────────────────────────┘
```

**Interactive States**:

**State 1** - User selects date:
```
Event Date: [2026-12-25 selected]
Checking availability...  ⏳
[Submit] (Disabled)
```

**State 2** - Date available:
```
Event Date: [2026-12-25]
✅ Great! This date is available.
[Submit Booking Request] (Enabled, gold)
```

**State 3** - Date NOT available:
```
Event Date: [2026-12-25]
❌ This date is already booked. Please select another.
[Date Not Available] (Disabled, gray)
```

**State 4** - After submission:
```
🎉 Booking submitted successfully! 
We will contact you soon.
[Form reset to empty]
```

---

### 6. Footer
**Visual**:
```
┌────────────────────────────────────────────────────┐
│  🌄 BACKGROUND                                      │
│  ┌─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐  │
│                                                     │
│  The Voice          Quick Links     Connect        │
│  (Gold gradient)                                    │
│                     • About         📷 📘 📺 💼   │
│  [Description]      • Services                      │
│                     • Gallery       📧 Email       │
│                     • Book Now      📞 Phone       │
│                                                     │
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─    │
│                                                     │
│  © 2026 The Voice - Wedding Anchor                 │
│                                                     │
└────────────────────────────────────────────────────┘
```

---

## 🎨 Color Scheme in Action

### Primary Colors
```
┌────────────────────────────────────┐
│  Gold (#D4AF37)      ████████      │  Headings, accents, buttons
│  White (#FFFFFF)     ████████      │  Primary text
│  Black Overlay       ████████      │  Background overlay
│  Gray (#9CA3AF)      ████████      │  Secondary text
└────────────────────────────────────┘
```

### Glassmorphism Colors
```
┌────────────────────────────────────┐
│  Glass Light         ░░░░░░░░      │  About card
│  Glass Dark          ████░░░░      │  Navbar, services
│  Glass Standard      ██░░░░░░      │  General cards
└────────────────────────────────────┘
```

---

## 🎭 Animation Flow

### Page Load (Hero)
```
[0.0s] Page loads
[0.2s] "The Voice" fades in from bottom
[0.5s] "of Your Celebration" fades in
[0.8s] CTA buttons scale in
[1.2s] Decorative line draws
[2.0s] Scroll indicator appears
```

### Scroll Animations
```
User scrolls to About section
↓
About card enters viewport
↓
[0.0s] Card fades in (opacity 0 → 1)
[0.0s] Card moves up (y: 100 → 0)
[0.3s] Decorative line animates
[0.8s] Stats start counting up
```

### Hover Effects
```
User hovers over service card
↓
[0.3s] Card lifts up (translateY: -10px)
[0.3s] Card scales slightly (1.02)
[0.3s] Border color brightens
```

---

## 📏 Spacing & Layout

### Desktop (1920x1080)
- **Max content width**: 1280px
- **Section padding**: 80px vertical, 24px horizontal
- **Card padding**: 40-64px
- **Gap between cards**: 32px

### Tablet (768-1024px)
- **Max content width**: 100%
- **Section padding**: 60px vertical, 20px horizontal
- **2-column grids**

### Mobile (< 768px)
- **Section padding**: 40px vertical, 16px horizontal
- **1-column grids**
- **Larger touch targets** (48px minimum)

---

## 🎬 Parallax Effect Visualization

```
Initial State (Scroll Position: 0):
┌────────────────────────────────────┐
│  🌄 Background Image               │  ← Fixed position
│  [Hero Content at top]             │  ← Scrolls normally
└────────────────────────────────────┘

After Scrolling 500px:
┌────────────────────────────────────┐
│  🌄 Same Background Image          │  ← Still fixed!
│  [About Content visible]           │  ← Has scrolled up
└────────────────────────────────────┘

After Scrolling 1000px:
┌────────────────────────────────────┐
│  🌄 Same Background Image          │  ← Still fixed!
│  [Services Content visible]        │  ← Has scrolled up
└────────────────────────────────────┘

Result: Content appears to glide over the background
```

---

## 🎨 Typography Scale

### Headings (Playfair Display)
```
Hero:     96px (desktop) / 48px (mobile)
H1:       72px / 40px
H2:       48px / 32px
H3:       32px / 24px
H4:       24px / 20px
```

### Body (Cormorant Garamond)
```
Large:    24px / 18px
Regular:  18px / 16px
Small:    16px / 14px
```

---

## 🖼️ Example Screenshot Descriptions

### Hero Section
*Imagine*: A stunning high-resolution photo of you (the anchor) at an elegant wedding, microphone in hand, smiling confidently. The image is slightly darkened (65% black overlay), making the large white and gold text pop perfectly. The glassmorphism navbar floats elegantly at the top like frosted glass.

### About Section
*Imagine*: The same background is still visible, but now a semi-transparent card floats in the center with your story. Through the blur, you can still see the background image, creating depth. Your achievement stats (500+ Events, 10+ Years) are displayed prominently in gold.

### Gallery
*Imagine*: A grid of your best moments - behind the mic at various celebrations, interacting with happy couples, candid shots during events. Each image zooms slightly when you hover, inviting clicks to see full-size versions.

### Booking Form
*Imagine*: An elegant form card with glassmorphism effect. When someone selects a date, they instantly see if you're available - creating trust and transparency. The gold submit button beckons them to book.

---

**This design creates a cinematic, premium experience that reflects the elegance and professionalism of a top-tier wedding anchor!**
