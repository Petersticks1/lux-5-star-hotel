import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Star } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-bg-dark relative overflow-hidden">
      <div className="container relative z-10">
        <div className="mb-16">
           <span className="text-[10px] tracking-[6px] uppercase text-white/40 font-bold mb-4 block">
              The LUX-5-STAR HOTEL
           </span>
           <h2 className="text-white font-serif text-[clamp(40px,5vw,64px)] leading-tight">
            About us
           </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-24 lg:gap-32">
          
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2 bg-bg-dark/40 backdrop-blur-sm border border-white/5 shadow-2xl relative z-20"
          >
            <div className="px-8 md:px-16 py-12 md:py-20 flex flex-col items-start text-left">
               {/* Stars Rating */}
               <div className="flex space-x-2 mb-6">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} size={14} className="fill-primary text-primary" />
                 ))}
               </div>
               
               <h2 className="text-white font-serif text-[clamp(40px,5.5vw,72px)] leading-[1.1] mb-8">
                 Enjoy a Luxury <br /> <span className="italic-serif text-primary">Experience</span>
               </h2>
               
               <div className="space-y-8 text-white/80 text-base leading-[1.8] font-light mb-12 max-w-lg">
                  <p>
                     Welcome to the premier five-star deluxe sanctuary of modern elegance. Our hotel offers meticulously designed spaces and premium amenities tailored for your ultimate comfort. Every detail is a reflection of our commitment to ensuring your stay is both memorable and profoundly relaxing.
                  </p>
                  <p>
                     Our dedicated staff and bespoke services create the perfect setting for both high-level business functions and refined leisure retreats. Experience exceptional hospitality within a sophisticated environment where your every need is anticipated.
                  </p>
               </div>
               
               {/* Reservation Contact */}
               <div className="flex items-center space-x-8 group cursor-pointer pt-8 border-t border-white/5 w-full">
                  <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500 flex-shrink-0">
                     <Phone size={24} strokeWidth={1} />
                  </div>
                  <div>
                     <p className="text-[10px] uppercase tracking-[4px] text-white/30 mb-2">Reservation</p>
                     <p className="text-2xl font-serif text-white group-hover:text-primary transition-colors">+234 707 719 5098</p>
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Right Image Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="lg:w-1/2 flex items-center justify-center relative w-full mt-12 lg:mt-0"
          >
            {/* Background Shape */}
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl opacity-30 transform -translate-x-1/2 -translate-y-1/2 scale-150 pointer-events-none"></div>
            
            <div className="relative flex gap-4 md:gap-8 items-start">
               {/* Image 1 - Lower/Left */}
               <motion.div 
                 initial={{ y: 80, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 transition={{ duration: 1.2, delay: 0.2 }}
                 className="w-[140px] xs:w-[180px] md:w-[280px] aspect-[3/4] overflow-hidden mt-12 md:mt-20"
               >
                  <img 
                    src="/img/rooms/8.jpg" 
                    alt="Fine Dining" 
                    className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000" 
                  />
               </motion.div>

               {/* Image 2 - Higher/Right */}
               <motion.div 
                 initial={{ y: -80, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 transition={{ duration: 1.2, delay: 0.4 }}
                 className="w-[160px] xs:w-[200px] md:w-[320px] aspect-[4/5] overflow-hidden shadow-2xl"
               >
                  <img 
                    src="/img/rooms/1.jpg" 
                    alt="Luxury Suite" 
                    className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000" 
                  />
               </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-[20%] right-[-10%] opacity-[0.02] text-[35vw] font-serif select-none pointer-events-none italic">
         Refined
      </div>
    </section>
  );
};

export default About;
