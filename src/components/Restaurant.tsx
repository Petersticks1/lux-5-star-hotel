import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const Restaurant: React.FC = () => {
   const [activeCategory, setActiveCategory] = useState('Starters');
   const containerRef = React.useRef(null);
   const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start end", "end start"]
   });

   const imgY = useTransform(scrollYProgress, [0, 1], [-100, 100]);

   return (
      <section id="restaurant" ref={containerRef} className="relative bg-bg-dark/20 overflow-hidden py-32">
         <div className="container relative z-10">
            <div className="mb-16">
               <span className="text-[10px] tracking-[6px] uppercase text-white/40 font-bold mb-4 block">
                  The LUX-5-STAR HOTEL
               </span>
               <h2 className="text-white font-serif text-[clamp(40px,5vw,64px)] leading-tight">
                  Dining & Restaurant
               </h2>
            </div>

            <div className="flex flex-col lg:flex-row items-center justify-between gap-20">
               {/* Left: Featured Greyscale Image */}
               <motion.div
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:w-[45%] relative group cursor-pointer"
               >
                  <div className="aspect-[4/3] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/5">
                     <motion.img
                        style={{ y: imgY }}
                        src="/img/restaurant/1.jpg"
                        alt="Signature Dining"
                        className="w-full h-full object-cover scale-110 grayscale group-hover:grayscale-0 transition-all duration-[1.5s] ease-out"
                     />
                  </div>
                  {/* Decorative ornament below image as seen in reference */}
                  <div className="mt-8 opacity-20 flex justify-center">
                     <svg width="120" height="20" viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 10C30 10 30 2 60 2C90 2 90 10 120 10M0 10C30 10 30 18 60 18C90 18 90 10 120 10" stroke="white" strokeWidth="0.5" />
                     </svg>
                  </div>
               </motion.div>

               {/* Right: Focused Content */}
               <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:w-[50%] space-y-12"
               >
                  <div className="space-y-8">
                     <p className="text-white/90 text-[clamp(18px,2.2vw,28px)] leading-[1.6] font-light max-w-2xl">
                        Our signature restaurant presents a dialogue between tradition and innovation. Led by award-winning chefs, we craft immersive sensory experiences tailored for the most discerning palates.
                     </p>

                     <p className="text-white/60 text-[clamp(12px,1vw,16px)] leading-relaxed font-light tracking-wide max-w-xl">
                        Experience a curation of rare seasonal ingredients sourced from exclusive local suppliers, paired with an extensive cellar of vintage labels.
                     </p>
                  </div>

                  <div className="pt-2">
                     <motion.a 
                        whileHover={{ scale: 1.05, backgroundColor: '#fff', color: '#000' }}
                        whileTap={{ scale: 0.95 }}
                        href="#digital-menu" 
                        className="relative group inline-flex px-12 py-5 bg-primary text-black text-[9px] tracking-[4px] uppercase font-bold overflow-hidden transition-all duration-700 hover:shadow-[0_20px_50px_rgba(200,169,106,0.3)]"
                     >
                        <span className="relative z-10">Explore the menu</span>
                        {/* Shine Effect Overlay */}
                        <span className="absolute inset-0 w-1/2 h-full bg-white/20 -skew-x-[45deg] -translate-x-[200%] group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out"></span>
                        <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-700"></span>
                     </motion.a>
                  </div>
               </motion.div>
            </div>

            {/* Restaurant Menu Section - Integrated */}
            <div id="digital-menu" className="mt-5 pt-5 border-t border-white/5 relative">
               {/* Decorative Connecting Line */}
               <div className="absolute top-0 left-0 w-[1px] h-24 bg-gradient-to-b from-primary/40 to-transparent"></div>

               <div className="mb-20">
                  {/* <span className="text-[10px] tracking-[6px] uppercase text-primary font-bold mb-4 block">
                 Menu Protocol
              </span> */}
                  <h3 className="text-white font-serif text-4xl lg:text-5xl leading-tight">
                     Restaurant Menu
                  </h3>
               </div>

               {/* Menu Categories Tabs - Center Aligned */}
               <div className="flex flex-wrap justify-center gap-2 md:gap-8 mb-20 px-4">
                  {['Starters', 'Mains', 'Salads', 'Wine'].map((cat) => (
                     <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 md:px-12 py-3 md:py-4 text-[9px] md:text-[10px] uppercase tracking-[3px] md:tracking-[4px] font-bold transition-all duration-500 border ${activeCategory === cat
                           ? 'border-primary text-primary bg-primary/5'
                           : 'border-transparent text-white/80 hover:text-white'
                           }`}
                     >
                        {cat}
                     </button>
                  ))}
               </div>

               {/* Menu Items Grid */}
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-16">
                  <AnimatePresence mode="wait">
                     <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="contents"
                     >
                        {menuItems[activeCategory].map((item: MenuItem, idx: number) => (
                           <div key={idx} className="group cursor-pointer">
                              <div className="flex justify-between items-end mb-4 relative pb-2 overflow-hidden">
                                 <h4 className="text-primary font-serif text-xl group-hover:translate-x-2 transition-transform duration-500">{item.name}</h4>
                                 <span className="text-primary font-serif text-lg">{item.price}</span>
                                 <div className="absolute bottom-0 left-0 w-full h-[1px] bg-primary/20 border-b border-dashed border-primary/80 opacity-40"></div>
                              </div>
                              <p className="text-white/80 text-xs tracking-widest leading-relaxed uppercase">
                                 {item.description}
                              </p>
                           </div>
                        ))}
                     </motion.div>
                  </AnimatePresence>
               </div>
            </div>
         </div>
      </section>
   );
};

interface MenuItem {
  name: string;
  price: string;
  description: string;
}

const menuItems: Record<string, MenuItem[]> = {
   'Starters': [
      { name: 'Mozzarella Dippers', price: '₦40,000', description: 'Fried mozzarella sticks, marinara sauce' },
      { name: 'Buffalo Wings', price: '₦55,000', description: 'Spicy chicken wings, blue cheese sauce, carrot, celery' },
      { name: 'Onion Rings', price: '₦48,000', description: 'Fried onion rings, smoked aioli' },
      { name: 'Chilli Con Carne', price: '₦48,000', description: 'Spicy ground beef, bacon, kidney beans' },
      { name: 'Fried Jalapeno', price: '₦80,000', description: 'Fried jalapeno pickles, cheddar sauce' },
      { name: 'Potato Skins', price: '₦65,000', description: 'Crispy potato skins, bacon & cheddar or vegetables' },
   ],
   'Mains': [
      { name: 'Prime Rib-Eye', price: '₦120,000', description: '300g premium steak, garlic butter, seasonal herbs' },
      { name: 'Glazed Salmon', price: '₦95,000', description: 'Miso glazed atlantic salmon, bok choy, sesame' },
      { name: 'Truffle Pasta', price: '₦85,000', description: 'Handmade linguine, shaved black truffle, parmesan cream' },
      { name: 'Herb Crusted Lamb', price: '₦110,000', description: 'Roasted lamb rack, mint pea puree, red wine jus' },
   ],
   'Salads': [
      { name: 'Caesar Royale', price: '₦45,000', description: 'Romaine hearts, sourdough croutons, white anchovies' },
      { name: 'Quinoa Power', price: '₦42,000', description: 'Red quinoa, roasted beets, goat cheese, candied walnuts' },
   ],
   'Wine': [
      { name: 'Vintage Merlot', price: '₦180,000', description: 'Bordeaux region, deep cherry notes, smooth finish' },
      { name: 'Golden Chardonnay', price: '₦150,000', description: 'Napa Valley, oak-aged, hints of crisp green apple' },
   ]
};

export default Restaurant;
