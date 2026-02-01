# 🔍 CODE REFERENCE - Key Implementations

## ⭐ MOST CRITICAL IMPLEMENTATIONS

### 1. Fixed Background with Parallax Effect

**File**: [src/index.css](src/index.css)
```css
/* CRITICAL: This creates the parallax effect */
.fixed-background {
  position: fixed;          /* Stays in place */
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: -1;              /* Behind all content */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;  /* ⭐ KEY for parallax */
}

/* Dark overlay for text readability */
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.65);  /* ⭐ 65% opacity */
  z-index: 1;
}

/* Scrollable content container */
.scrollable-content {
  position: relative;
  z-index: 2;               /* Above background */
  min-height: 100vh;
}
```

**File**: [src/components/Layout/Layout.jsx](src/components/Layout/Layout.jsx)
```jsx
const Layout = ({ children }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const backgroundImages = [
    '/images/anchor-bg-1.jpg',
    '/images/anchor-bg-2.jpg',
    '/images/anchor-bg-3.jpg',
  ];

  // Rotate images every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % backgroundImages.length
      );
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full min-h-screen">
      {/* FIXED BACKGROUND - STAYS IN PLACE WHILE CONTENT SCROLLS */}
      <div className="fixed-background">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            style={{
              backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
              backgroundAttachment: 'fixed',  /* ⭐ CRITICAL */
            }}
          />
        </AnimatePresence>
        {/* Dark overlay */}
        <div className="overlay" />
      </div>

      {/* SCROLLABLE CONTENT */}
      <div className="scrollable-content">
        {children}
      </div>
    </div>
  );
};
```

**Why This Works**:
- `position: fixed` on background keeps it stationary
- `background-attachment: fixed` creates parallax effect
- `z-index: -1` puts it behind content
- `z-index: 2` on content ensures it scrolls over background
- Dark overlay ensures text remains readable

---

### 2. Glassmorphism Effect

**File**: [src/index.css](src/index.css)
```css
/* Standard glassmorphism */
.glass {
  background: rgba(255, 255, 255, 0.08);  /* Semi-transparent white */
  backdrop-filter: blur(12px);             /* ⭐ Blur effect */
  -webkit-backdrop-filter: blur(12px);     /* Safari support */
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}

/* Dark variant for more contrast */
.glass-dark {
  background: rgba(0, 0, 0, 0.4);          /* Semi-transparent black */
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Light variant */
.glass-light {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.25);
}
```

**Usage Examples**:
```jsx
// Navbar
<nav className="glass-dark">...</nav>

// About card
<div className="glass-light rounded-3xl p-10">...</div>

// Services cards
<div className="glass-dark rounded-2xl p-8">...</div>
```

---

### 3. Date Availability Validation (MOST CRITICAL)

**File**: [src/components/Booking/BookingForm.jsx](src/components/Booking/BookingForm.jsx)
```jsx
const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '',
    eventDate: '', venue: '', eventType: 'Wedding', message: ''
  });
  
  const [isDateAvailable, setIsDateAvailable] = useState(true);
  const [isCheckingDate, setIsCheckingDate] = useState(false);

  // ⭐ CHECK DATE AVAILABILITY
  const checkDateAvailability = async (date) => {
    if (!date) return;

    setIsCheckingDate(true);
    try {
      const response = await axios.get(`/api/availability?date=${date}`);
      
      if (response.data.success) {
        setIsDateAvailable(response.data.available);
        
        if (!response.data.available) {
          setSubmitStatus({
            type: 'error',
            message: '❌ This date is already booked.'
          });
        } else {
          setSubmitStatus({
            type: 'success',
            message: '✅ Date is available!'
          });
        }
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsCheckingDate(false);
    }
  };

  // ⭐ HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Check availability when date changes
    if (name === 'eventDate') {
      checkDateAvailability(value);
    }
  };

  // ⭐ HANDLE FORM SUBMISSION
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent submission if date not available
    if (!isDateAvailable) {
      setSubmitStatus({
        type: 'error',
        message: 'This date is not available.'
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post('/api/book', formData);
      
      if (response.data.success) {
        setSubmitStatus({
          type: 'success',
          message: '🎉 Booking submitted successfully!'
        });
        // Reset form
        setFormData({ /* reset values */ });
      }
    } catch (error) {
      if (error.response?.status === 409) {
        setSubmitStatus({
          type: 'error',
          message: 'Date was just booked. Please select another.'
        });
        setIsDateAvailable(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Date input */}
      <input
        type="date"
        name="eventDate"
        value={formData.eventDate}
        onChange={handleChange}  /* ⭐ Triggers availability check */
        min={new Date().toISOString().split('T')[0]}
      />

      {/* Submit button - disabled if date unavailable */}
      <button
        type="submit"
        disabled={!isDateAvailable || isSubmitting}
        className={isDateAvailable ? 'btn-gold' : 'bg-gray-600'}
      >
        {isSubmitting ? 'Submitting...' : 
         !isDateAvailable ? 'Date Not Available' : 
         'Submit Booking'}
      </button>
    </form>
  );
};
```

---

### 4. Backend API - Date Availability

**File**: [backend/routes/bookingRoutes.js](backend/routes/bookingRoutes.js)
```javascript
// ⭐ CHECK DATE AVAILABILITY
router.get('/availability', async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ 
        success: false,
        message: 'Date parameter is required' 
      });
    }

    // Query for confirmed bookings on this date
    const booking = await Booking.findOne({
      eventDate: new Date(date),
      status: 'Confirmed'  // Only confirmed bookings block dates
    });

    if (booking) {
      return res.json({ 
        success: true,
        available: false,
        message: 'Date is not available' 
      });
    }

    res.json({ 
      success: true,
      available: true,
      message: 'Date is available' 
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Failed to check availability',
      error: error.message 
    });
  }
});

// ⭐ CREATE BOOKING
router.post('/book', async (req, res) => {
  try {
    const { name, email, phone, eventDate, venue, eventType, message } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !eventDate || !venue) {
      return res.status(400).json({ 
        success: false,
        message: 'All fields are required' 
      });
    }

    // ⭐ DOUBLE-CHECK AVAILABILITY (race condition protection)
    const existingBooking = await Booking.findOne({
      eventDate: new Date(eventDate),
      status: 'Confirmed'
    });

    if (existingBooking) {
      return res.status(409).json({ 
        success: false,
        message: 'This date is already booked.' 
      });
    }

    // Create new booking
    const newBooking = new Booking({
      name, email, phone,
      eventDate: new Date(eventDate),
      venue, eventType, message,
      status: 'Pending'  // New bookings start as pending
    });

    await newBooking.save();

    res.status(201).json({ 
      success: true,
      message: 'Booking request submitted successfully!',
      booking: newBooking
    });

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Failed to create booking',
      error: error.message 
    });
  }
});
```

---

### 5. MongoDB Schema with Indexes

**File**: [backend/models/Booking.js](backend/models/Booking.js)
```javascript
import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
  },
  eventDate: {
    type: Date,
    required: [true, 'Event date is required'],
  },
  venue: {
    type: String,
    required: [true, 'Venue is required'],
  },
  eventType: {
    type: String,
    enum: ['Wedding', 'Reception', 'Engagement', 'Corporate', 'Other'],
    default: 'Wedding',
  },
  message: String,
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// ⭐ COMPOUND INDEX for fast availability queries
bookingSchema.index({ eventDate: 1, status: 1 });

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
```

**Why Index Matters**:
- Without index: O(n) - scans all documents
- With index: O(1) - direct lookup
- Critical for performance as bookings grow

---

### 6. Tailwind Configuration

**File**: [tailwind.config.js](tailwind.config.js)
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',  // ⭐ Primary gold
          light: '#F4D03F',
          dark: '#B8860B',
        },
      },
      fontFamily: {
        cinematic: ['Playfair Display', 'serif'],
        elegant: ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
}
```

**Usage**:
```jsx
<h1 className="text-gold">Title</h1>
<p className="font-cinematic">Heading</p>
<p className="font-elegant">Body text</p>
```

---

### 7. Smooth Scroll Navigation

**File**: [src/components/Navbar/Navbar.jsx](src/components/Navbar/Navbar.jsx)
```jsx
import { Link } from 'react-scroll';

const Navbar = () => {
  const navLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Services', to: 'services' },
    { name: 'Gallery', to: 'gallery' },
    { name: 'Book Now', to: 'booking' },
  ];

  return (
    <nav className="glass-dark">
      {navLinks.map((link) => (
        <Link
          key={link.name}
          to={link.to}           // Scroll target
          smooth={true}          // ⭐ Smooth scroll
          duration={800}         // 800ms animation
          offset={-100}          // Offset for fixed navbar
          spy={true}             // Highlight active section
          activeClass="text-gold"
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
};
```

**Section IDs**:
```jsx
<section id="hero">...</section>
<section id="about">...</section>
<section id="services">...</section>
<section id="gallery">...</section>
<section id="booking">...</section>
```

---

### 8. Framer Motion Animations

**Fade in on scroll**:
```jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Component = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,   // Animate only once
    threshold: 0.2,      // Trigger at 20% visibility
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1 }}
    >
      Content
    </motion.div>
  );
};
```

**Hover effects**:
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Button
</motion.button>
```

---

### 9. Image Gallery with Lightbox

**File**: [src/components/Gallery/Gallery.jsx](src/components/Gallery/Gallery.jsx)
```jsx
const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {galleryImages.map((image) => (
          <motion.div
            key={image.id}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedImage(image)}
            className="zoom-hover cursor-pointer"
          >
            <img src={image.src} alt={image.alt} />
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
        >
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-[85vh]"
          />
          <button onClick={() => setSelectedImage(null)}>
            ×
          </button>
        </motion.div>
      )}
    </>
  );
};
```

---

### 10. Express Server Setup

**File**: [backend/server.js](backend/server.js)
```javascript
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bookingRoutes from './routes/bookingRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.error('❌ MongoDB Error:', err));

// Routes
app.use('/api', bookingRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

---

## 🎯 Quick Testing Commands

### Test Backend API
```bash
# Check availability
curl http://localhost:5000/api/availability?date=2026-12-25

# Create booking
curl -X POST http://localhost:5000/api/book \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "eventDate": "2026-12-25",
    "venue": "Test Venue",
    "eventType": "Wedding"
  }'

# Get all bookings
curl http://localhost:5000/api/bookings
```

---

## 🔧 Common Customizations

### Change Background Rotation Speed
```jsx
// In Layout.jsx
setInterval(() => {
  // Change images
}, 8000);  // ← Change this value (milliseconds)
```

### Adjust Overlay Darkness
```css
/* In index.css */
.overlay {
  background: rgba(0, 0, 0, 0.65);  /* ← Change 0.65 */
}
```

### Modify Gold Color
```javascript
// In tailwind.config.js
gold: {
  DEFAULT: '#D4AF37',  /* ← Change this */
}
```

---

**These are the most critical code implementations for your wedding anchor portfolio!**
