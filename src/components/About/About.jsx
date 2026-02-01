import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-5xl">
        {/* Glass Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="glass-light rounded-3xl p-10 md:p-16"
        >
          {/* Section Title */}
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="cinematic-heading text-4xl md:text-5xl mb-8"
          >
            <span className="gold-gradient">About Me</span>
          </motion.h2>

          {/* Decorative Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: '100px' } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1 bg-gold mb-10"
          />

          {/* About Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="space-y-6"
          >
            <p className="elegant-text text-lg md:text-xl text-gray-100 leading-relaxed">
              With over 10 years of experience in the wedding industry, I bring 
              energy, elegance, and expertise to every celebration. As a professional 
              wedding anchor and emcee, I understand that your special day deserves 
              nothing but perfection.
            </p>

            <p className="elegant-text text-lg md:text-xl text-gray-100 leading-relaxed">
              From intimate gatherings to grand celebrations, I craft each moment 
              with care, ensuring your guests are engaged, entertained, and creating 
              memories that last a lifetime. My approach blends traditional values 
              with contemporary flair, making every event unique and unforgettable.
            </p>

            <p className="elegant-text text-lg md:text-xl text-gray-100 leading-relaxed">
              Let me be the voice that brings your vision to life, orchestrating 
              seamless transitions and creating an atmosphere of joy, laughter, 
              and celebration throughout your special day.
            </p>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-gold/30"
          >
            <div className="text-center">
              <h3 className="cinematic-heading text-5xl gold-gradient mb-2">500+</h3>
              <p className="elegant-text text-lg text-gray-300">Events Hosted</p>
            </div>
            <div className="text-center">
              <h3 className="cinematic-heading text-5xl gold-gradient mb-2">10+</h3>
              <p className="elegant-text text-lg text-gray-300">Years Experience</p>
            </div>
            <div className="text-center">
              <h3 className="cinematic-heading text-5xl gold-gradient mb-2">100%</h3>
              <p className="elegant-text text-lg text-gray-300">Client Satisfaction</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
