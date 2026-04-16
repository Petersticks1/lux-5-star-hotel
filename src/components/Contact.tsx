import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const socials = [
  { icon: <Facebook size={16} strokeWidth={1.5} />, href: '#' },
  { icon: <Instagram size={16} strokeWidth={1.5} />, href: '#' },
  { icon: <Twitter size={16} strokeWidth={1.5} />, href: '#' },
  { icon: <Linkedin size={16} strokeWidth={1.5} />, href: '#' },
];

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-bg-dark/80 pt-20 md:pt-32 pb-12 overflow-hidden relative">
      <div className="container relative z-10">
        <div className="mb-12 md:mb-16">
          <span className="text-[10px] tracking-[6px] uppercase text-white/40 font-bold mb-4 block">
            The LUX-5-STAR HOTEL
          </span>
          <h2 className="text-white font-serif text-[clamp(40px,5vw,64px)] leading-tight">
            Contact us
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20 mb-20 md:mb-32">

          {/* Brand Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-serif tracking-[0.2em] mb-4 text-white">LUX-5-STAR HOTEL</h2>
            </div>

            <p className="text-white/60 text-[13px] leading-relaxed font-light">
              Experience the pinnacle of hospitality. Where timeless elegance meets modern luxury in an environment designed for the extraordinary.
            </p>

            <div className="flex space-x-6">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center border border-white/5 hover:border-primary hover:text-primary transition-all duration-300 text-white/40"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <h3 className="font-sans text-[10px] uppercase tracking-[5px] text-primary mb-12 font-semibold">Contact</h3>
            <ul className="space-y-10">
              <li>
                <p className="text-[10px] uppercase tracking-[3px] text-white/70 mb-3">Address</p>
                <p className="text-base font-serif font-light text-white/80 leading-relaxed max-w-[250px]">
                  3rd floor, Opposite Cathedral of St. Peter Ang. Sec. Sch, Along Oba Ademola Maternity Hospital, Ake, Abeokuta.
                </p>
              </li>
              <li>
                <p className="text-[10px] uppercase tracking-[3px] text-white/20 mb-3">Reservations</p>
                <p className="text-lg font-serif font-light text-white/80 tracking-widest">+234 707 719 5098</p>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-sans text-[10px] uppercase tracking-[5px] text-primary mb-12 font-semibold">Explore</h3>
            <ul className="space-y-6">
              {['About Us', 'Suites', 'Dining', 'Wellness', 'History', 'Events'].map(link => (
                <li key={link}>
                  <a href="#" className="text-[13px] text-white/70 hover:text-primary transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-primary mr-0 group-hover:mr-4 transition-all"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Map Portal */}
          <div>
            <h3 className="font-sans text-[10px] uppercase tracking-[5px] text-primary mb-12 font-semibold">Location</h3>
            <div className="aspect-square bg-white/[0.03] border border-white/10 relative group overflow-hidden grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 shadow-2xl">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src="https://maps.google.com/maps?q=Opposite%20Cathedral%20of%20St.%20Peter%20Ake%20Abeokuta&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="opacity-60 group-hover:opacity-100 transition-opacity duration-1000"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-12 border-t border-white/5 flex justify-center items-center text-white/70 text-[10px] uppercase tracking-[4px]">
          <p className="text-center">LUX-5-STAR HOTEL © 2026 Built With 🤎 By <span className="text-primary cursor-pointer hover:underline">Altair Attic</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
