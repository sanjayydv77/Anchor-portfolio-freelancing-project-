import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      title: 'Wedding Ceremonies',
      description: 'Complete emcee services for your wedding ceremony, from the grand entrance to the final send-off.',
      icon: '💍',
    },
    {
      title: 'Reception Hosting',
      description: 'Engaging and entertaining hosting for your wedding reception, keeping guests entertained throughout.',
      icon: '🎉',
    },
    {
      title: 'Corporate Events',
      description: 'Professional hosting for corporate gatherings, product launches, and business celebrations.',
      icon: '💼',
    },
    {
      title: 'Engagement Ceremonies',
      description: 'Creating the perfect atmosphere for your engagement celebration with elegance and charm.',
      icon: '💖',
    },
    {
      title: 'Cultural Events',
      description: 'Respecting traditions while adding modern flair to cultural celebrations and festivals.',
      icon: '🎭',
    },
    {
      title: 'Custom Packages',
      description: 'Tailored hosting packages designed specifically for your unique event requirements.',
      icon: '✨',
    },
  ];

  return (
    <section
      id="services"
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
            <span className="gold-gradient">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="elegant-text text-xl text-gray-200 max-w-2xl mx-auto">
            Comprehensive hosting solutions tailored to make your event extraordinary
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 100 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-dark rounded-2xl p-8 hover:border-gold transition-all cursor-pointer"
            >
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                className="text-6xl mb-6"
              >
                {service.icon}
              </motion.div>

              {/* Title */}
              <h3 className="cinematic-heading text-2xl text-gold mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="elegant-text text-lg text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="elegant-text text-xl text-gray-200 mb-6">
            Ready to make your event unforgettable?
          </p>
          <motion.a
            href="#booking"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-gold rounded-full px-10 py-4 text-lg inline-block"
          >
            Book Your Date
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
