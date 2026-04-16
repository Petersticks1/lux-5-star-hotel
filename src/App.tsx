import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollCanvas from './components/ScrollCanvas';
import About from './components/About';
import Rooms from './components/Rooms';
import Restaurant from './components/Restaurant';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Contact from './components/Contact';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-bg-dark text-white selection:bg-primary selection:text-black">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[120] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Ambient Background Glow */}
            <motion.div 
               animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute w-[40vw] h-[40vw] bg-primary/5 rounded-full blur-[100px] pointer-events-none"
            />

            <div className="relative z-10 flex flex-col items-center">
              {/* Star Rating Animation */}
              <div className="flex space-x-3 mb-8">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: i * 0.15,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                  >
                    <Star size={18} className="fill-primary text-primary drop-shadow-[0_0_15px_rgba(200,169,106,0.6)]" />
                  </motion.div>
                ))}
              </div>

              {/* Text Reveal Animation */}
              <div className="overflow-hidden mb-4">
                <motion.h1 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-4xl md:text-5xl font-serif tracking-[0.3em] md:tracking-[0.4em] text-white"
                >
                  LUX-5-STAR
                </motion.h1>
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="flex items-center space-x-6 mb-16 opacity-80"
              >
                <div className="h-[1px] w-12 bg-primary/40"></div>
                <p className="text-[9px] md:text-[10px] tracking-[6px] uppercase text-primary font-bold italic">Hotel</p>
                <div className="h-[1px] w-12 bg-primary/40"></div>
              </motion.div>

              {/* Bespoke Loader Bar */}
              <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
                ></motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          
          <main>
            {/* The Integrated Fixed Scrollytelling Background */}
            <ScrollCanvas>
               <Hero />
               <About />
               <Rooms />
               <Restaurant />
               <Facilities />
               <Gallery />
               <Testimonials />
               <Booking />
            </ScrollCanvas>
          </main>
          
          <Contact />
          
          {/* Global Aesthetic Grain */}
          <div className="fixed inset-0 pointer-events-none z-[999] grain"></div>
        </motion.div>
      )}
    </div>
  );
};

export default App;
