import express from 'express';
import Booking from '../models/Booking.js';

const router = express.Router();

// POST /api/book - Create a new booking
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

    // Check if date is already booked and confirmed
    const existingBooking = await Booking.findOne({
      eventDate: new Date(eventDate),
      status: 'Confirmed'
    });

    if (existingBooking) {
      return res.status(409).json({ 
        success: false,
        message: 'This date is already booked. Please choose another date.' 
      });
    }

    // Create new booking
    const newBooking = new Booking({
      name,
      email,
      phone,
      eventDate: new Date(eventDate),
      venue,
      eventType: eventType || 'Wedding',
      message,
      status: 'Pending'
    });

    await newBooking.save();

    res.status(201).json({ 
      success: true,
      message: 'Booking request submitted successfully! We will contact you soon.',
      booking: newBooking
    });

  } catch (error) {
    console.error('Booking Error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to create booking',
      error: error.message 
    });
  }
});

// GET /api/availability - Check date availability
router.get('/availability', async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ 
        success: false,
        message: 'Date parameter is required' 
      });
    }

    const booking = await Booking.findOne({
      eventDate: new Date(date),
      status: 'Confirmed'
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
    console.error('Availability Check Error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to check availability',
      error: error.message 
    });
  }
});

// GET /api/bookings - Get all bookings (for admin)
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .sort({ eventDate: -1 })
      .limit(50);

    res.json({ 
      success: true,
      count: bookings.length,
      bookings 
    });

  } catch (error) {
    console.error('Get Bookings Error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch bookings',
      error: error.message 
    });
  }
});

export default router;
