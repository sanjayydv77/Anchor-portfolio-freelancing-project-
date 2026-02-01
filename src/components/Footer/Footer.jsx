import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Instagram', url: '#', icon: '📷' },
    { name: 'Facebook', url: '#', icon: '📘' },
    { name: 'YouTube', url: '#', icon: '📺' },
    { name: 'LinkedIn', url: '#', icon: '💼' },
  ];

  return (
    <footer className="relative py-12 px-6 border-t border-gold/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="cinematic-heading text-3xl gold-gradient mb-4">
              The Voice
            </h3>
            <p className="elegant-text text-gray-300 leading-relaxed">
              Creating unforgettable moments with elegance, charm, and the 
              perfect words for your special day.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="cinematic-heading text-xl text-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="elegant-text text-gray-300 hover:text-gold transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="elegant-text text-gray-300 hover:text-gold transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="elegant-text text-gray-300 hover:text-gold transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#booking" className="elegant-text text-gray-300 hover:text-gold transition-colors">
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="cinematic-heading text-xl text-gold mb-4">
              Connect
            </h4>
            <div className="flex space-x-4 mb-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-3xl hover:text-gold transition-colors"
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <p className="elegant-text text-gray-300">
              📧 contact@weddinganchor.com
            </p>
            <p className="elegant-text text-gray-300">
              📞 +1 (555) 000-0000
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gold/20 pt-6 text-center">
          <p className="elegant-text text-gray-400">
            © {currentYear} The Voice - Wedding Anchor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
