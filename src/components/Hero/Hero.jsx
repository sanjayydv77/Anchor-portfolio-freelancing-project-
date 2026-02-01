import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center text-center px-6 pt-32"
    >
      <div className="max-w-5xl">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="cinematic-heading text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight"
        >
          <span className="gold-gradient">The Voice</span>
          <br />
          <span className="text-white">of Your Celebration</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="elegant-text text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto"
        >
          Transforming moments into unforgettable memories with elegance, 
          charm, and the perfect words for your special day.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            to="booking"
            smooth={true}
            duration={800}
            className="cursor-pointer"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold rounded-full text-lg px-10 py-4"
            >
              Book Your Event
            </motion.button>
          </Link>

          <Link
            to="about"
            smooth={true}
            duration={800}
            className="cursor-pointer"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass px-10 py-4 rounded-full text-lg text-white border-2 border-gold"
            >
              Learn More
            </motion.button>
          </Link>
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ duration: 1, delay: 1.2 }}
          className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-16"
        />
      </div>
    </section>
  );
};

export default Hero;
