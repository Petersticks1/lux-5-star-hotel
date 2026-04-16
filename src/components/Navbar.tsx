import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const targetId = hash.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
          const headerOffset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    
    // Check initial hash
    if (window.location.hash) {
      setTimeout(handleHashChange, 500);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Restaurant', href: '#restaurant' },
    { name: 'Facilities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed w-full z-[100] transition-all duration-700 ease-[0.16, 1, 0.3, 1] ${isScrolled
          ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 py-4'
          : 'bg-transparent py-10'
        }`}
    >
      {/* Top Scroll Progress Line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-primary origin-left z-10"
        style={{ scaleX }}
      />

      <div className="max-w-[1920px] mx-auto px-[5vw] flex justify-between items-center">
        {/* Logo Section */}
        <a href="#home" className="flex flex-col group cursor-pointer">
          <motion.span
            className="text-white text-base md:text-lg font-serif tracking-[0.4em] leading-none"
          >
            LUX-5-STAR
          </motion.span>
        </a>

        {/* Desktop Menu - Refined Spacing */}
        <div className="hidden lg:flex items-center gap-12">
          <nav className="flex items-center gap-10">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="group relative font-sans text-[10px] uppercase tracking-[2.5px] font-bold text-white/50 hover:text-white transition-all duration-500"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-500 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          <div className="h-6 w-[1px] bg-white/10 mx-2"></div>

          <motion.a
            whileHover={{ scale: 1.05, backgroundColor: '#fff', color: '#000' }}
            whileTap={{ scale: 0.95 }}
            href="#booking"
            className="btn-luxury !py-3 !px-10 !text-[9px] shadow-2xl shadow-primary/10 border border-primary/20"
          >
            Book Now
          </motion.a>
        </div>

        {/* Mobile Toggle UI */}
        <div className="lg:hidden flex items-center">
          <button
            className="w-10 h-10 flex flex-col items-center justify-center space-y-1 focus:outline-none group"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className={`block h-[1px] bg-white transition-all duration-500 ${mobileMenuOpen ? 'w-8 rotate-45 translate-y-[2px]' : 'w-6'}`}></span>
            <span className={`block h-[1px] bg-white transition-all duration-500 ${mobileMenuOpen ? 'w-8 -rotate-45 -translate-y-[2px]' : 'w-8'}`}></span>
          </button>
        </div>
      </div>

      {/* Slide-down Mobile Menu - Primary Theme */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 w-full bg-[#c8a96a] z-[90] overflow-hidden border-t border-black/5 shadow-2xl"
          >
            <div className="flex flex-col items-center py-16 px-12">
              <nav className="flex flex-col items-center space-y-8 w-full">
                {menuItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-sans text-[12px] uppercase tracking-[5px] text-black font-black hover:text-white transition-colors text-center w-full"
                  >
                    {item.name}
                  </motion.a>
                ))}

                <div className="pt-8 w-full flex justify-center">
                  <motion.a
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    href="#booking"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-10 py-4 bg-black text-white text-[10px] uppercase tracking-[4px] font-bold hover:bg-white hover:text-black transition-all duration-500 shadow-xl"
                  >
                    Book Now
                  </motion.a>
                </div>
              </nav>

              <div className="mt-16 pt-8 border-t border-black/10 w-48 text-center text-black/40">
                <p className="text-[8px] tracking-[4px] uppercase font-black">Luxury Protocol</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
