import React from 'react';
import { motion } from 'framer-motion';

const images = [
  { src: '/img/rooms/1.jpg', span: 'col-span-2', aspect: 'aspect-video' },
  { src: '/img/rooms/2.jpg', span: 'col-span-2', aspect: 'aspect-video' },
  { src: '/img/rooms/3.jpg', span: 'col-span-2', aspect: 'aspect-video', mobileHidden: true },
  { src: '/img/rooms/4.jpg', span: 'col-span-3', aspect: 'aspect-[16/10]' },
  { src: '/img/rooms/5.jpg', span: 'col-span-3', aspect: 'aspect-[16/10]' },
  { src: '/img/rooms/6.jpg', span: 'col-span-2', aspect: 'aspect-[3/4]' },
  { src: '/img/rooms/7.jpg', span: 'col-span-2', aspect: 'aspect-[3/4]' },
  { src: '/img/rooms/8.jpg', span: 'col-span-2', aspect: 'aspect-[3/4]', mobileHidden: true },
  { src: '/img/rooms/image.png', span: 'col-span-3', aspect: 'aspect-[16/10]' },
  { src: '/img/rooms/13.png', span: 'col-span-3', aspect: 'aspect-[16/10]' },
  { src: '/img/rooms/12.png', span: 'col-span-2', aspect: 'aspect-[3/4]' },
  { src: '/img/rooms/11.png', span: 'col-span-2', aspect: 'aspect-[3/4]' },
  { src: '/img/rooms/10.jpg', span: 'col-span-2', aspect: 'aspect-[3/4]', mobileHidden: true },
  { src: '/img/rooms/9.jpg', span: 'col-span-6', aspect: 'aspect-[21/9]' },
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="section-padding bg-bg-dark border-t border-white/5">
      <div className="container">
        <div className="mb-16">
          <span className="text-[10px] tracking-[6px] uppercase text-white/40 font-bold mb-4 block">
            The LUX-5-STAR HOTEL
          </span>
          <h2 className="text-white font-serif text-[clamp(40px,5vw,64px)] leading-tight">
            Our Gallery
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-8">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className={`${
                img.span === 'col-span-2' ? 'col-span-1 md:col-span-2' : 
                img.span === 'col-span-3' ? 'col-span-2 md:col-span-3' :
                img.span === 'col-span-6' ? 'col-span-2 md:col-span-6' : img.span
              } ${img.mobileHidden ? 'hidden md:block' : ''} relative overflow-hidden group`}
            >
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                src={img.src}
                alt={`Gallery ${index}`}
                className={`w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 ${img.aspect}`}
              />

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
