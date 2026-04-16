import React from 'react';
import { motion } from 'framer-motion';

const suites = [
  {
    name: 'Junior Suite',
    price: '₦225,000',
    img: '/img/rooms/13.png',
    colSpan: 'lg:col-span-2'
  },
  {
    name: 'Family Room',
    price: '₦300,000',
    img: '/img/rooms/12.png',
    colSpan: 'lg:col-span-2'
  },
  {
    name: 'Double Room',
    price: '₦375,000',
    img: '/img/rooms/3.jpg',
    colSpan: 'lg:col-span-2'
  },
  {
    name: 'Executive Room',
    price: '₦450,000',
    img: '/img/rooms/4.jpg',
    colSpan: 'lg:col-span-3'
  },
  {
    name: 'Superior Room',
    price: '₦225,000',
    img: '/img/rooms/image.png',
    colSpan: 'lg:col-span-3'
  }
];

const Rooms: React.FC = () => {
  return (
    <section id="rooms" className="section-padding bg-bg-dark relative overflow-hidden">
      <div className="container relative z-10">
        <div className="mb-16">
           <span className="text-[10px] tracking-[6px] uppercase text-white/40 font-bold mb-4 block">
              The LUX-5-STAR HOTEL
           </span>
           <h2 className="text-white font-serif text-[clamp(40px,5vw,64px)] leading-tight">
              Rooms & Suites
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {suites.map((suite, index) => (
            <motion.div
              key={suite.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className={`group relative overflow-hidden aspect-[4/5] md:aspect-[3/4] ${suite.colSpan}`}
            >
              {/* Image Background */}
              <img 
                src={suite.img} 
                alt={suite.name} 
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-[2s] ease-[0.16, 1, 0.3, 1]" 
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700"></div>

              {/* Vertical "BOOK" Badge */}
              <div className="absolute top-8 right-8 overflow-hidden">
                 <div className="border border-white/40 px-2 py-4 backdrop-blur-sm group-hover:border-primary group-hover:bg-primary group-hover:text-black transition-all duration-500">
                    <span className="text-[9px] font-bold tracking-[4px] uppercase [writing-mode:vertical-lr] rotate-180">
                       Book
                    </span>
                 </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-10 left-10 right-10 flex flex-col items-start translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                 <span className="text-[9px] md:text-[10px] uppercase tracking-[4px] text-primary mb-4 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-100">
                    {suite.price} / Night
                 </span>
                 <h3 className="text-2xl md:text-4xl font-serif text-white tracking-tight border-b border-transparent group-hover:border-primary/40 pb-2 transition-all duration-700">
                    {suite.name}
                 </h3>
                 
                 {/* Decorative Line (Screenshot detail: small line under name) */}
                 <div className="w-12 h-[1px] bg-white/20 mt-6 group-hover:w-full group-hover:bg-primary transition-all duration-1000"></div>
              </div>

              {/* Tap/Hover Interaction Layer */}
              <a href="#booking" className="absolute inset-0 z-20 cursor-pointer">
                 <span className="sr-only">Book {suite.name}</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute bottom-[-10%] left-[-5%] opacity-[0.02] text-[40vw] font-serif select-none pointer-events-none italic">
         Stay
      </div>
    </section>
  );
};

export default Rooms;
