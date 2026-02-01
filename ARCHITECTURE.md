# 🎬 Project Architecture & Data Flow

## 📐 Visual Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + Vite)                 │
│                     Port 3000                                │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              Layout.jsx (Wrapper)                      │ │
│  │  ┌─────────────────────────────────────────────────┐  │ │
│  │  │  Fixed Background (z-index: -1)                  │  │ │
│  │  │  - background-attachment: fixed ← PARALLAX       │  │ │
│  │  │  - Dark Overlay (65% opacity)                    │  │ │
│  │  └─────────────────────────────────────────────────┘  │ │
│  │  ┌─────────────────────────────────────────────────┐  │ │
│  │  │  Scrollable Content (z-index: 2)                 │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │  Navbar (Glassmorphism)                  │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │  Hero Section                             │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │  About (Glass Card)                       │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │  Services (Glass Cards)                   │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │  Gallery (Masonry Grid)                   │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │  Booking Form ⭐ (Date Validation)        │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │  Footer                                   │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  └─────────────────────────────────────────────────┘  │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                            ↕ API Calls (Axios)
┌─────────────────────────────────────────────────────────────┐
│                 BACKEND (Express + Node.js)                 │
│                     Port 5000                                │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Routes:                                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  POST /api/book                                       │  │
│  │  - Validate input                                     │  │
│  │  - Check date availability                            │  │
│  │  - Save to MongoDB                                    │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  GET /api/availability?date=YYYY-MM-DD               │  │
│  │  - Query MongoDB for confirmed bookings               │  │
│  │  - Return available/not available                     │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  GET /api/bookings                                    │  │
│  │  - Return all bookings (Admin)                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                            ↕ Mongoose
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                       │
│                     Port 27017                               │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Collection: bookings                                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  {                                                    │  │
│  │    _id: ObjectId,                                     │  │
│  │    name: "John Doe",                                  │  │
│  │    email: "john@example.com",                         │  │
│  │    phone: "+1234567890",                              │  │
│  │    eventDate: ISODate("2026-12-25"),  ← INDEXED      │  │
│  │    venue: "Grand Hotel",                              │  │
│  │    eventType: "Wedding",                              │  │
│  │    message: "Looking forward...",                     │  │
│  │    status: "Confirmed", ← INDEXED                     │  │
│  │    createdAt: ISODate("2026-02-02")                   │  │
│  │  }                                                    │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Date Validation Flow (Critical Feature)

```
┌─────────────────────────────────────────────────────────────────┐
│                USER INTERACTION                                 │
└─────────────────────────────────────────────────────────────────┘
                            ↓
            User selects date in form input
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│             BookingForm.jsx - handleChange()                    │
│  if (name === 'eventDate') {                                    │
│    checkDateAvailability(value);                                │
│  }                                                               │
└─────────────────────────────────────────────────────────────────┘
                            ↓
            setIsCheckingDate(true)
            Show "Checking availability..."
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│         FRONTEND: checkDateAvailability()                       │
│  axios.get(`/api/availability?date=${date}`)                    │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│         BACKEND: GET /api/availability                          │
│  const booking = await Booking.findOne({                        │
│    eventDate: new Date(date),                                   │
│    status: 'Confirmed'                                          │
│  });                                                             │
│                                                                  │
│  if (booking exists) → return { available: false }              │
│  else → return { available: true }                              │
└─────────────────────────────────────────────────────────────────┘
                            ↓
                    ┌───────┴────────┐
                    │                │
            Available = false    Available = true
                    │                │
                    ↓                ↓
        ┌──────────────────┐  ┌──────────────────┐
        │ Disable Submit   │  │ Enable Submit    │
        │ Show "❌ Date    │  │ Show "✅ Date    │
        │ Not Available"   │  │ Available"       │
        └──────────────────┘  └──────────────────┘
                                      │
                          User clicks "Submit"
                                      ↓
┌─────────────────────────────────────────────────────────────────┐
│         FRONTEND: handleSubmit()                                │
│  if (!isDateAvailable) {                                        │
│    return error; // Prevent submission                          │
│  }                                                               │
│  axios.post('/api/book', formData)                              │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│         BACKEND: POST /api/book                                 │
│  // Double-check availability                                   │
│  const existingBooking = await Booking.findOne({                │
│    eventDate: new Date(eventDate),                              │
│    status: 'Confirmed'                                          │
│  });                                                             │
│                                                                  │
│  if (existingBooking) {                                         │
│    return 409 Conflict; // Race condition check                │
│  }                                                               │
│                                                                  │
│  // Save new booking                                            │
│  const newBooking = new Booking({...formData});                 │
│  await newBooking.save();                                       │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│         MONGODB: Save Document                                  │
│  bookings.insertOne({                                           │
│    name, email, phone, eventDate,                               │
│    venue, eventType, message,                                   │
│    status: 'Pending',                                           │
│    createdAt: new Date()                                        │
│  })                                                              │
└─────────────────────────────────────────────────────────────────┘
                            ↓
            Success Response → Frontend
                            ↓
        Show "🎉 Booking submitted successfully!"
        Reset form + Clear inputs
```

---

## 🎨 CSS Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    index.css (Global Styles)                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  @tailwind base;                                                 │
│  @tailwind components;                                           │
│  @tailwind utilities;                                            │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  .fixed-background  ← PARALLAX EFFECT                      │ │
│  │  - position: fixed                                          │ │
│  │  - z-index: -1                                              │ │
│  │  - background-attachment: fixed  ⭐                         │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  .overlay  ← DARK OVERLAY FOR READABILITY                  │ │
│  │  - position: absolute                                       │ │
│  │  - background: rgba(0, 0, 0, 0.65)  ⭐ 65% opacity         │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  .glass  ← GLASSMORPHISM EFFECT                            │ │
│  │  - background: rgba(255, 255, 255, 0.08)                   │ │
│  │  - backdrop-filter: blur(12px)  ⭐                          │ │
│  │  - border: 1px solid rgba(255, 255, 255, 0.18)             │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  .glass-dark  ← DARK GLASS VARIANT                         │ │
│  │  - background: rgba(0, 0, 0, 0.4)                          │ │
│  │  - backdrop-filter: blur(16px)                              │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  .gold-gradient  ← PREMIUM TEXT EFFECT                     │ │
│  │  - background: linear-gradient(...)                         │ │
│  │  - -webkit-background-clip: text                            │ │
│  │  - -webkit-text-fill-color: transparent                     │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📦 Component Hierarchy

```
App.jsx
└── Router
    └── Layout.jsx  ← Fixed Background Container
        ├── Fixed Background Layer (z-index: -1)
        │   ├── Background Images (rotating)
        │   └── Dark Overlay (65%)
        │
        └── Scrollable Content (z-index: 2)
            ├── Navbar.jsx  ← Glassmorphism
            ├── Hero.jsx
            ├── About.jsx  ← Glass Card
            ├── Services.jsx  ← Glass Cards
            ├── Gallery.jsx  ← Masonry + Lightbox
            ├── BookingSection.jsx
            │   └── BookingForm.jsx  ← Date Validation ⭐
            └── Footer.jsx
```

---

## 🔐 State Management Flow

```
BookingForm Component State:
┌────────────────────────────────────────────────────┐
│  formData: {                                        │
│    name, email, phone, eventDate,                   │
│    venue, eventType, message                        │
│  }                                                   │
│                                                      │
│  isDateAvailable: boolean  ⭐ Controls submit       │
│  isCheckingDate: boolean                            │
│  isSubmitting: boolean                              │
│  submitStatus: { type, message }                    │
└────────────────────────────────────────────────────┘
         ↓ User types/selects
┌────────────────────────────────────────────────────┐
│  handleChange(e)                                    │
│  - Update formData                                  │
│  - If eventDate changed → checkDateAvailability()   │
└────────────────────────────────────────────────────┘
         ↓
┌────────────────────────────────────────────────────┐
│  checkDateAvailability(date)                        │
│  - API call to /api/availability                    │
│  - Update isDateAvailable                           │
│  - Update submitStatus                              │
└────────────────────────────────────────────────────┘
         ↓ User submits
┌────────────────────────────────────────────────────┐
│  handleSubmit(e)                                    │
│  - Validate form                                    │
│  - Check isDateAvailable                            │
│  - API call to /api/book                            │
│  - Handle response                                  │
│  - Reset form on success                            │
└────────────────────────────────────────────────────┘
```

---

## 🎯 Z-Index Layers

```
Layer Hierarchy (bottom to top):
┌────────────────────────────────────────────────────┐
│  z-index: -1    Fixed Background + Overlay         │
├────────────────────────────────────────────────────┤
│  z-index: 2     Scrollable Content                 │
├────────────────────────────────────────────────────┤
│  z-index: 50    Navbar (Sticky)                    │
├────────────────────────────────────────────────────┤
│  z-index: 50    Gallery Lightbox Modal             │
├────────────────────────────────────────────────────┤
│  z-index: 50    Scroll Indicator                   │
└────────────────────────────────────────────────────┘
```

---

## 📊 Database Indexes

```
Booking Collection:
┌────────────────────────────────────────────────────┐
│  Compound Index:                                    │
│  { eventDate: 1, status: 1 }                       │
│                                                      │
│  Purpose: Fast availability queries                 │
│  Query: db.bookings.find({                          │
│    eventDate: ISODate("2026-12-25"),               │
│    status: "Confirmed"                              │
│  })                                                  │
│                                                      │
│  Performance: O(1) lookup instead of O(n) scan     │
└────────────────────────────────────────────────────┘
```

---

## 🚀 Build & Deploy Flow

```
Development:
┌────────────────────────────────────────────────────┐
│  npm run dev         → Vite dev server (3000)      │
│  npm run server:dev  → Nodemon backend (5000)      │
└────────────────────────────────────────────────────┘

Production Build:
┌────────────────────────────────────────────────────┐
│  npm run build       → Creates dist/ folder        │
│  - Minified JS/CSS                                  │
│  - Optimized assets                                 │
│  - Tree-shaking                                     │
└────────────────────────────────────────────────────┘
         ↓
┌────────────────────────────────────────────────────┐
│  Deploy Frontend:                                   │
│  - Vercel (Recommended)                             │
│  - Netlify                                          │
│  - Connect to Git repo                              │
│  - Auto-deploy on push                              │
└────────────────────────────────────────────────────┘
         ↓
┌────────────────────────────────────────────────────┐
│  Deploy Backend:                                    │
│  - Railway (Recommended)                            │
│  - Heroku                                           │
│  - Set environment variables                        │
│  - Connect to MongoDB Atlas                         │
└────────────────────────────────────────────────────┘
         ↓
┌────────────────────────────────────────────────────┐
│  Database:                                          │
│  - MongoDB Atlas (Cloud)                            │
│  - Create cluster                                   │
│  - Whitelist IPs                                    │
│  - Get connection string                            │
└────────────────────────────────────────────────────┘
```

---

## 🎨 Color Palette

```
┌────────────────────────────────────────────────────┐
│  Primary Colors:                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │  Gold:    #D4AF37  ████████████              │ │
│  │  Light:   #F4D03F  ████████████              │ │
│  │  Dark:    #B8860B  ████████████              │ │
│  └──────────────────────────────────────────────┘ │
│                                                      │
│  Background Colors:                                 │
│  ┌──────────────────────────────────────────────┐ │
│  │  Black Overlay:  rgba(0,0,0,0.65)  █████     │ │
│  │  Glass Light:    rgba(255,255,255,0.12)      │ │
│  │  Glass Dark:     rgba(0,0,0,0.4)   ████      │ │
│  └──────────────────────────────────────────────┘ │
│                                                      │
│  Text Colors:                                       │
│  ┌──────────────────────────────────────────────┐ │
│  │  Primary:   #FFFFFF  ████████████████████    │ │
│  │  Secondary: #E5E5E5  ████████████████████    │ │
│  │  Muted:     #9CA3AF  ████████████████        │ │
│  └──────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

---

**This architecture ensures:**
- ✅ Smooth parallax scrolling
- ✅ Readable text over any background
- ✅ Real-time date validation
- ✅ Optimized database queries
- ✅ Scalable component structure
- ✅ Production-ready deployment
