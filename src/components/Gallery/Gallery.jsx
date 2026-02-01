import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Gallery = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedImage, setSelectedImage] = useState(null);

  // Replace with your actual gallery images
  const galleryImages = [
    { id: 1, src: '/images/gallery-1.jpg', alt: 'Wedding Event 1' },
    { id: 2, src: '/images/gallery-2.jpg', alt: 'Wedding Event 2' },
    { id: 3, src: '/images/gallery-3.jpg', alt: 'Corporate Event' },
    { id: 4, src: '/images/gallery-4.jpg', alt: 'Engagement Ceremony' },
    { id: 5, src: '/images/gallery-5.jpg', alt: 'Reception Hosting' },
    { id: 6, src: '/images/gallery-6.jpg', alt: 'Cultural Event' },
    { id: 7, src: '/images/gallery-7.jpg', alt: 'Wedding Ceremony' },
    { id: 8, src: '/images/gallery-8.jpg', alt: 'Grand Celebration' },
    { id: 9, src: '/images/gallery-9.jpg', alt: 'Elegant Event' },
  ];

  return (
    <section
      id="gallery"
      ref={ref}
      className="min-h-screen py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="cinematic-heading text-4xl md:text-6xl mb-6">
            <span className="gold-gradient">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="elegant-text text-xl text-gray-200 max-w-2xl mx-auto">
            Moments captured from unforgettable celebrations
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(image)}
              className="zoom-hover rounded-2xl overflow-hidden glass cursor-pointer h-80"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x500/1a1a1a/D4AF37?text=Event+Photo';
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              className="relative max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white text-4xl font-bold bg-black bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center hover:bg-gold transition-colors"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
