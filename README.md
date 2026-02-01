# Wedding Anchor Portfolio - Setup & Run Guide

## 🎯 Project Overview
A cinematic, immersive portfolio website for a wedding anchor/emcee built with the MERN stack featuring:
- Fixed parallax background with anchor images
- Glassmorphism UI design
- Real-time date availability checking
- Complete booking system with MongoDB

---

## 📁 Project Structure
```
anchor port/
├── backend/
│   ├── models/
│   │   └── Booking.js          # MongoDB booking schema
│   ├── routes/
│   │   └── bookingRoutes.js    # API endpoints
│   └── server.js               # Express server
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   └── Layout.jsx      # Fixed background wrapper
│   │   ├── Navbar/
│   │   │   └── Navbar.jsx      # Glassmorphism navbar
│   │   ├── Hero/
│   │   │   └── Hero.jsx        # Hero section
│   │   ├── About/
│   │   │   └── About.jsx       # About with glass cards
│   │   ├── Services/
│   │   │   └── Services.jsx    # Services grid
│   │   ├── Gallery/
│   │   │   └── Gallery.jsx     # Masonry gallery
│   │   ├── Booking/
│   │   │   ├── BookingForm.jsx      # Form with date validation
│   │   │   └── BookingSection.jsx   # Booking section wrapper
│   │   └── Footer/
│   │       └── Footer.jsx      # Footer
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles + glassmorphism
├── public/
│   └── images/                 # Place your anchor images here
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### Additional required package:
```bash
npm install react-scroll react-intersection-observer
```

### 2. Setup MongoDB
Make sure MongoDB is installed and running:
```bash
# Windows (if MongoDB is installed)
net start MongoDB

# Or use MongoDB Atlas (cloud) and update the .env file
```

### 3. Configure Environment Variables
The `.env` file is already created with:
```
MONGODB_URI=mongodb://localhost:27017/wedding-anchor
PORT=5000
```

Update `MONGODB_URI` if using MongoDB Atlas or a different connection string.

### 4. Add Your Images
Place your anchor images in the `public/images/` folder:
- `anchor-bg-1.jpg` - Main background image
- `anchor-bg-2.jpg` - Secondary background
- `anchor-bg-3.jpg` - Tertiary background
- `gallery-1.jpg` through `gallery-9.jpg` - Gallery images

---

## 🎬 Running the Application

### Start Backend Server (Terminal 1)
```bash
npm run server:dev
```
Server will run on: http://localhost:5000

### Start Frontend (Terminal 2)
```bash
npm run dev
```
Frontend will run on: http://localhost:3000

---

## 🎨 Key Design Features Implemented

### 1. **Fixed Background with Parallax Effect**
- Location: `src/components/Layout/Layout.jsx`
- CSS: `src/index.css` (`.fixed-background` class)
- Background images stay fixed while content scrolls
- Dark overlay (65% opacity) ensures text readability
- Smooth transitions between background images

### 2. **Glassmorphism Effect**
- CSS Classes: `.glass`, `.glass-dark`, `.glass-light`
- Applied to: Navbar, About section, Services cards, Booking form
- Uses `backdrop-filter: blur()` for frosted glass effect
- Semi-transparent backgrounds with subtle borders

### 3. **Booking System with Date Validation**
- **Frontend**: `src/components/Booking/BookingForm.jsx`
- **Backend**: `backend/routes/bookingRoutes.js`
- **Logic**:
  1. User selects a date
  2. System automatically queries `/api/availability`
  3. If date is confirmed/booked, submit button is disabled
  4. User sees real-time feedback
  5. Form only submits if date is available

### 4. **API Endpoints**

#### POST `/api/book`
Create a new booking
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  phone: "+1234567890",
  eventDate: "2025-12-25",
  venue: "Grand Hotel",
  eventType: "Wedding",
  message: "Looking forward to working with you!"
}
```

#### GET `/api/availability?date=2025-12-25`
Check if a date is available
```javascript
{
  success: true,
  available: false,
  message: "Date is not available"
}
```

#### GET `/api/bookings`
Get all bookings (admin)

---

## 🎯 Customization Guide

### 1. Change Color Scheme
Edit `tailwind.config.js`:
```javascript
colors: {
  gold: {
    DEFAULT: '#YOUR_COLOR',
    light: '#YOUR_LIGHT_COLOR',
    dark: '#YOUR_DARK_COLOR',
  }
}
```

### 2. Adjust Overlay Opacity
Edit `src/index.css`:
```css
.overlay {
  background: rgba(0, 0, 0, 0.65); /* Change 0.65 to your preferred opacity */
}
```

### 3. Change Background Images
- Replace images in `public/images/`
- Update paths in `src/components/Layout/Layout.jsx`:
```javascript
const backgroundImages = [
  '/images/your-image-1.jpg',
  '/images/your-image-2.jpg',
];
```

### 4. Modify Services
Edit `src/components/Services/Services.jsx` - Update the `services` array

### 5. Update Contact Information
Edit `src/components/Footer/Footer.jsx` and `src/components/Booking/BookingSection.jsx`

---

## 📱 Responsive Design
- Mobile-first approach
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px)
- Hamburger menu for mobile navigation
- Touch-friendly buttons and interactions

---

## 🎭 Animation Features
- Framer Motion for smooth animations
- Scroll-triggered animations using `react-intersection-observer`
- Page load animations
- Hover effects on images and buttons
- Smooth scrolling between sections

---

## 🔒 Security Notes
- Add input validation on backend
- Implement rate limiting for API endpoints
- Add authentication for admin routes
- Sanitize user inputs
- Use environment variables for sensitive data

---

## 🚢 Production Deployment

### Build Frontend
```bash
npm run build
```

### Deploy Options
1. **Vercel/Netlify** (Frontend)
2. **Heroku/Railway** (Backend)
3. **MongoDB Atlas** (Database)

### Environment Variables for Production
```
MONGODB_URI=your_atlas_connection_string
PORT=5000
NODE_ENV=production
```

---

## 📝 TODO / Enhancements
- [ ] Add admin dashboard to manage bookings
- [ ] Email notifications on booking
- [ ] Payment integration
- [ ] Calendar view for availability
- [ ] WhatsApp integration
- [ ] Testimonials section
- [ ] Video gallery
- [ ] Blog/News section

---

## 🎉 Features Checklist
- ✅ Fixed background with parallax effect
- ✅ Dark overlay (65% opacity)
- ✅ Glassmorphism UI
- ✅ Smooth scroll navigation
- ✅ Responsive design
- ✅ Real-time date availability checking
- ✅ MongoDB booking system
- ✅ Framer Motion animations
- ✅ Image gallery with lightbox
- ✅ Gold color theme (#D4AF37)
- ✅ Cinematic typography
- ✅ Services showcase
- ✅ Contact form with validation

---

## 💡 Pro Tips

1. **Image Optimization**: Compress images before uploading (use TinyPNG or similar)
2. **Loading States**: Already implemented in booking form
3. **Error Handling**: Comprehensive error handling in place
4. **SEO**: Add meta tags in `index.html`
5. **Performance**: Use lazy loading for images

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas, whitelist your IP

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Or change port in .env
```

### Framer Motion Issues
```bash
npm install framer-motion@latest
```

---

## 📞 Support
For any issues or questions, refer to the documentation or create an issue in the repository.

---

**Built with ❤️ using React, Node.js, Express, MongoDB, Tailwind CSS, and Framer Motion**
