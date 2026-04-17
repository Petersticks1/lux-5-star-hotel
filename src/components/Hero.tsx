import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';

const Hero: React.FC = () => {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const taglines = [
    "Urban chaos silenced by architectural mastery",
    "Generic distance replaced by bespoke curated experiences",
    "The modern rush transformed into profound stillness",
    "Life's noise surrendered to the art of luxury"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Content Layer */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container relative z-10"
      >
        <div className="flex flex-col items-center text-center py-20">
          {/* Main Cinematic Title with reveal effect */}
          <motion.h1 
            variants={itemVariants}
            className="text-white font-serif text-[clamp(40px,11vw,160px)] leading-[0.9] mb-8 tracking-tighter"
          >
            <span className="block overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as const, delay: 0.6 }}
                className="block"
              >
                LUX-5-STAR
              </motion.span>
            </span>
            <span className="block overflow-hidden mt-1">
              <motion.span 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as const, delay: 0.8 }}
                className="italic-serif text-primary block"
              >
                HOTEL
              </motion.span>
            </span>
          </motion.h1>
          
          {/* Refined Dynamic Tagline */}
          <div className="h-16 md:h-12 mb-12 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p 
                key={taglineIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-xl mx-auto text-white/60 text-[10px] md:text-xs leading-[1.8] tracking-[0.3em] font-bold uppercase text-center"
              >
                 {taglines[taglineIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
          
          {/* Interactive CTAs */}
          <motion.div 
             variants={itemVariants}
             className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-16 pointer-events-auto w-full md:w-auto px-4 sm:px-0"
          >
             <motion.a 
                whileHover={{ scale: 1.05, backgroundColor: '#fff', color: '#000' }}
                whileTap={{ scale: 0.98 }}
                href="#booking" 
                className="btn-luxury w-full sm:w-auto !py-4 sm:!py-5 !px-8 sm:!px-12 !text-[9px] shadow-2xl shadow-primary/10 border border-primary/20 text-center"
             >
                <span className="relative z-10">Book Your Presence</span>
                {/* Shine Effect Overlay */}
                <span className="absolute inset-0 w-1/2 h-full bg-white/20 -skew-x-[45deg] -translate-x-[200%] group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out"></span>
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-700"></span>
             </motion.a>

             <motion.a 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                href="#rooms" 
                className="relative group w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 border border-white/20 text-white text-[9px] tracking-[4px] uppercase font-bold overflow-hidden transition-all duration-700 backdrop-blur-sm hover:bg-white hover:text-black hover:border-white text-center"
             >
                <span className="relative z-10 transition-colors duration-700">The Collection</span>
                <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out"></span>
             </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Aesthetic Scroll Indicator - Redefined & Hidden on smaller heights to prevent overlap */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center pointer-events-none"
      >
     
        <div className="relative w-[1px] h-20 bg-white/5 overflow-hidden">
           <motion.div 
             animate={{ 
               y: ['-100%', '100%'],
               opacity: [0, 1, 0]
             }}
             transition={{ 
               duration: 3, 
               repeat: Infinity, 
               ease: "easeInOut" 
             }}
             className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-primary to-transparent"
           />
        </div>
      </motion.div>

      {/* Subtle Background Texture Over Canvas */}
      <div className="absolute inset-0 pointer-events-none z-[1] bg-gradient-to-b from-bg-dark/40 via-transparent to-bg-dark/80"></div>
    </section>
  );
};

export default Hero;
