import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Alex Adekunle",
    role: "Collector",
    text: "The Hotel is a masterpiece of architectural silence. Every shadow and highlight seems to have been composed by a master. Pure perfection.",
  },
  {
    name: "Rose Adigun",
    role: "Art Director",
    text: "Unequivocally the most photogenic hospitality experience in the world. The lighting in the Horizon Penthouse is simply divine.",
  },
  {
    name: "Tunde Falana",
    role: "Private Investor",
    text: "An oasis of utter tranquility amidst the chaos of modernity. The service is predictive, not just reactive. A league of its own.",
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="section-padding bg-bg-deep/20 border-t border-white/5">
      <div className="container overflow-hidden">
        <div className="max-w-4xl mx-auto text-center mb-32">
           <span className="section-subtitle">Exalted Opinions</span>
           <h2 className="section-title">Endorsements from <br /> <span className="italic-serif text-primary">The Discerning</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/50 divide-y md:divide-y-0 md:divide-x divide-white/50">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: index * 0.3 }}
              className="p-8 sm:p-12 md:p-16 hover:bg-white/[0.01] transition-colors duration-700 group"
            >
              <div className="mb-12 font-serif text-4xl text-primary/20 group-hover:text-primary/60 transition-colors duration-700">“</div>
              <p className="text-white/70 text-lg font-serif italic mb-12 leading-relaxed tracking-wide">
                 {test.text}
              </p>
              <div className="border-t border-white/5 pt-8">
                 <h4 className="text-white text-[10px] uppercase tracking-[4px] font-bold">{test.name}</h4>
                 <p className="text-primary text-[8px] uppercase tracking-[3px] mt-2 font-black">{test.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
