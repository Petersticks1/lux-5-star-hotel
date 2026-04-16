import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Coffee, Smartphone, Shield, Waves, MapPin, Dumbbell, Car, Weight, Wifi, Bed, Heart, CarFront } from 'lucide-react';

const facilities = [
  { title: 'Central A/C', icon: <Wind size={20} strokeWidth={1} />, desc: 'Intelligent climate integration.' },
  { title: 'Morning Buffet', icon: <Coffee size={20} strokeWidth={1} />, desc: 'Artisanal culinary start.' },
  { title: 'Smart Controls', icon: <Smartphone size={20} strokeWidth={1} />, desc: 'Seamless room automation.' },
  { title: 'Private Security', icon: <Shield size={20} strokeWidth={1} />, desc: 'Absolute peace of mind.' },
  { title: 'Infinity Pool', icon: <Waves size={20} strokeWidth={1} />, desc: 'Heated rooftop sanctuary.' },
  { title: 'City Tours', icon: <MapPin size={20} strokeWidth={1} />, desc: 'Curated local discovery.' },
  { title: 'Car Park', icon: <Car size={20} strokeWidth={1} />, desc: 'Secure vehicle storage.' },
  { title: 'Gym', icon: <Dumbbell size={20} strokeWidth={1} />, desc: 'State-of-the-art fitness center.' },
  { title: 'Wifi', icon: <Wifi size={20} strokeWidth={1} />, desc: 'High speed internet.' },
  { title: 'Convenient room', icon: <Bed size={20} strokeWidth={1} />, desc: 'Comfortable and spacious rooms.' },
  { title: 'Love Garden', icon: <Heart size={20} strokeWidth={1} />, desc: 'Romantic atmosphere.'},
  {title: 'Pick up and drop', icon: <CarFront size={20} strokeWidth={1} />, desc: 'Pick up and drop facility.'}







];

const Facilities: React.FC = () => {
  return (
    <section id="amenities" className="section-padding bg-transparent border-y border-white/5">
      <div className="container">
        <div className="mb-16">
          <span className="text-[10px] tracking-[6px] uppercase text-white/40 font-bold mb-4 block">
            The LUX-5-STAR HOTEL
          </span>
          <h2 className="text-white font-serif text-[clamp(40px,5vw,64px)] leading-tight">
            Our Facilities
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 md:gap-12">
          {facilities.map((fac, index) => (
            <motion.div
              key={fac.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center group p-10 md:p-14 bg-bg-dark border border-white/50 hover:border-primary/40 transition-all duration-700"
            >
              <div className="text-primary mb-10 flex justify-center group-hover:scale-110 transition-transform duration-500">
                {fac.icon}
              </div>
              <h3 className="text-sm font-serif text-white mb-4 uppercase tracking-widest">{fac.title}</h3>
              <p className="text-[9px] uppercase tracking-[3px] text-white/70 font-bold group-hover:text-primary/60 transition-colors">
                {fac.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
