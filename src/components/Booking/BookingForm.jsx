import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    venue: '',
    eventType: 'Wedding',
    message: '',
  });

  const [isDateAvailable, setIsDateAvailable] = useState(true);
  const [isCheckingDate, setIsCheckingDate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  // Check date availability when user selects a date
  const checkDateAvailability = async (date) => {
    if (!date) return;

    setIsCheckingDate(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      const response = await axios.get(`/api/availability?date=${date}`);
      
      if (response.data.success) {
        setIsDateAvailable(response.data.available);
        
        if (!response.data.available) {
          setSubmitStatus({
            type: 'error',
            message: '❌ This date is already booked. Please select another date.'
          });
        } else {
          setSubmitStatus({
            type: 'success',
            message: '✅ Great! This date is available.'
          });
        }
      }
    } catch (error) {
      console.error('Error checking availability:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Unable to check date availability. Please try again.'
      });
    } finally {
      setIsCheckingDate(false);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Check date availability when user selects a date
    if (name === 'eventDate') {
      checkDateAvailability(value);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!formData.name || !formData.email || !formData.phone || 
        !formData.eventDate || !formData.venue) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fill in all required fields.'
      });
      return;
    }

    // Check if date is available before submitting
    if (!isDateAvailable) {
      setSubmitStatus({
        type: 'error',
        message: 'This date is not available. Please select another date.'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post('/api/book', formData);

      if (response.data.success) {
        setSubmitStatus({
          type: 'success',
          message: '🎉 Booking submitted successfully! We will contact you soon.'
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventDate: '',
          venue: '',
          eventType: 'Wedding',
          message: '',
        });
        setIsDateAvailable(true);
      }
    } catch (error) {
      console.error('Booking error:', error);
      
      if (error.response?.status === 409) {
        setSubmitStatus({
          type: 'error',
          message: '❌ This date was just booked. Please select another date.'
        });
        setIsDateAvailable(false);
      } else {
        setSubmitStatus({
          type: 'error',
          message: 'Failed to submit booking. Please try again.'
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="glass-light rounded-3xl p-8 md:p-12 max-w-3xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block elegant-text text-lg text-gray-200 mb-2">
            Your Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-5 py-3 bg-black/30 border border-gold/30 rounded-lg text-white elegant-text text-lg focus:outline-none focus:border-gold transition-colors"
            placeholder="Enter your full name"
          />
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block elegant-text text-lg text-gray-200 mb-2">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 bg-black/30 border border-gold/30 rounded-lg text-white elegant-text text-lg focus:outline-none focus:border-gold transition-colors"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block elegant-text text-lg text-gray-200 mb-2">
              Phone *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 bg-black/30 border border-gold/30 rounded-lg text-white elegant-text text-lg focus:outline-none focus:border-gold transition-colors"
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>

        {/* Event Date & Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block elegant-text text-lg text-gray-200 mb-2">
              Event Date *
            </label>
            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-5 py-3 bg-black/30 border border-gold/30 rounded-lg text-white elegant-text text-lg focus:outline-none focus:border-gold transition-colors"
            />
            {isCheckingDate && (
              <p className="text-sm text-gold mt-2">Checking availability...</p>
            )}
          </div>

          <div>
            <label className="block elegant-text text-lg text-gray-200 mb-2">
              Event Type
            </label>
            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              className="w-full px-5 py-3 bg-black/30 border border-gold/30 rounded-lg text-white elegant-text text-lg focus:outline-none focus:border-gold transition-colors"
            >
              <option value="Wedding">Wedding</option>
              <option value="Reception">Reception</option>
              <option value="Engagement">Engagement</option>
              <option value="Corporate">Corporate</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Venue */}
        <div>
          <label className="block elegant-text text-lg text-gray-200 mb-2">
            Venue *
          </label>
          <input
            type="text"
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            required
            className="w-full px-5 py-3 bg-black/30 border border-gold/30 rounded-lg text-white elegant-text text-lg focus:outline-none focus:border-gold transition-colors"
            placeholder="Event venue location"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block elegant-text text-lg text-gray-200 mb-2">
            Additional Information
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full px-5 py-3 bg-black/30 border border-gold/30 rounded-lg text-white elegant-text text-lg focus:outline-none focus:border-gold transition-colors resize-none"
            placeholder="Tell us more about your event..."
          />
        </div>

        {/* Status Messages */}
        {submitStatus.message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-lg ${
              submitStatus.type === 'success'
                ? 'bg-green-500/20 border border-green-500/50 text-green-200'
                : 'bg-red-500/20 border border-red-500/50 text-red-200'
            }`}
          >
            <p className="elegant-text text-lg">{submitStatus.message}</p>
          </motion.div>
        )}

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={!isDateAvailable || isSubmitting || isCheckingDate}
          whileHover={isDateAvailable && !isSubmitting ? { scale: 1.02 } : {}}
          whileTap={isDateAvailable && !isSubmitting ? { scale: 0.98 } : {}}
          className={`w-full py-4 rounded-full text-lg font-semibold transition-all ${
            isDateAvailable && !isSubmitting
              ? 'btn-gold cursor-pointer'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? 'Submitting...' : 
           isCheckingDate ? 'Checking Date...' :
           !isDateAvailable ? 'Date Not Available' : 
           'Submit Booking Request'}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default BookingForm;
