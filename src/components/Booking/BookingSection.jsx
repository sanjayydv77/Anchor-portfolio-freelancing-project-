import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import BookingForm from './BookingForm';

const BookingSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="booking"
      ref={ref}
      className="min-h-screen py-20 px-6 flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="cinematic-heading text-4xl md:text-6xl mb-6">
            <span className="gold-gradient">Book Your Event</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="elegant-text text-xl text-gray-200 max-w-2xl mx-auto">
            Let's create unforgettable memories together. Fill out the form below 
            and I'll get back to you within 24 hours.
          </p>
        </motion.div>

        {/* Booking Form */}
        <BookingForm />

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="elegant-text text-lg text-gray-300 mb-4">
            Prefer to reach out directly?
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a
              href="mailto:contact@weddinganchor.com"
              className="elegant-text text-lg text-gold hover:text-gold-light transition-colors"
            >
              📧 contact@weddinganchor.com
            </a>
            <span className="hidden md:block text-gold">|</span>
            <a
              href="tel:+15550000000"
              className="elegant-text text-lg text-gold hover:text-gold-light transition-colors"
            >
              📞 +1 (555) 000-0000
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
