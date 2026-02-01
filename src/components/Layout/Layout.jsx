import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of background images - Replace these paths with your actual anchor images
  const backgroundImages = [
    '/images/anchor-bg-1.jpg',  // Main anchor photo
    '/images/anchor-bg-2.jpg',  // Anchor at an event
    '/images/anchor-bg-3.jpg',  // Anchor with mic
  ];

  // Rotate background images every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % backgroundImages.length
      );
    }, 8000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <div className="relative w-full min-h-screen">
      {/* FIXED BACKGROUND WITH PARALLAX EFFECT - CRITICAL IMPLEMENTATION */}
      <div className="fixed-background">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundAttachment: 'fixed',
            }}
          />
        </AnimatePresence>
        
        {/* Dark Overlay for Text Readability - 65% opacity */}
        <div className="overlay" />
      </div>

      {/* SCROLLABLE CONTENT CONTAINER */}
      <div className="scrollable-content relative z-10">
        {children}
      </div>
    </div>
  );
};

export default Layout;
