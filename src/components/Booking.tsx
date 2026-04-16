import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Booking: React.FC = () => {
   const [formData, setFormData] = useState({
      name: '',
      phone: '',
      email: '',
      serviceType: 'Room Reservation',
      message: ''
   });

   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
   };

   const generateWhatsAppLink = () => {
      const text = `⚜️ *LUX-5-STAR PROTOCOL INQUIRY* ⚜️\n\n` +
         `*Client:* ${formData.name}\n` +
         `*Protocol:* ${formData.serviceType}\n` +
         `*Contact Details:* ${formData.phone}\n` +
         `*Message/Request:* ${formData.message}\n\n` +
         `_Awaiting curator response..._`;

      return `https://wa.me/+2347077195098?text=${encodeURIComponent(text)}`;
   };

   return (
      <section id="booking" className="section-padding relative overflow-hidden flex items-center min-h-screen">
         {/* Background Cinematic Overlay */}
         <div className="absolute inset-0 z-0">
            <img
               src="/img/restaurant/1.jpg"
               alt="Interior"
               className="w-full h-full object-cover opacity-30 grayscale-[0.8] blur-[8px]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-bg-dark via-bg-dark/95 to-bg-dark/80"></div>
         </div>

         <div className="container relative z-10 px-4 md:px-0">
            <motion.div
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1.2 }}
               className="max-w-6xl mx-auto bg-bg-dark/80 backdrop-blur-3xl border border-white/20 shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden"
            >
               <div className="flex flex-col lg:flex-row">

                  {/* Left Info Panel - High Contrast Gold */}
                  <div className="lg:w-[40%] p-10 md:p-24 bg-primary text-black flex flex-col justify-center relative overflow-hidden lg:border-r border-black/5">
                     <div className="relative z-10">
                        <span className="text-[10px] uppercase tracking-[6px] font-black mb-8 border-b border-black/20 pb-4 inline-block">Curator Hub</span>
                        <h2 className="text-3xl md:text-6xl font-serif mb-8 md:mb-12 leading-tight break-words">
                           lux-5-star <br />
                           <span className="italic-serif text-black/90">Curations</span>
                        </h2>
                        <p className="text-black/70 text-sm md:text-base leading-relaxed mb-12 md:mb-16 max-w-sm font-medium">
                           Experience the definitive standard of hospitality. Initiate your request for room service, reservations, or private facility enquiries through our priority protocol.
                        </p>

                        <div className="space-y-8 md:space-y-12">
                           <div className="group cursor-pointer">
                              <p className="text-[8px] uppercase tracking-[4px] font-black mb-2 opacity-50 group-hover:opacity-100 transition-opacity">Global Concierge</p>
                              <p className="text-lg md:text-xl font-serif hover:translate-x-2 transition-transform duration-500">+234 707 719 5098</p>
                           </div>
                           <div className="group cursor-pointer">
                              <p className="text-[8px] uppercase tracking-[4px] font-black mb-2 opacity-50 group-hover:opacity-100 transition-opacity">Protocol Liaison</p>
                              <p className="text-lg md:text-xl font-serif hover:translate-x-2 transition-transform duration-500">altairattic@gmail.com</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Right Form Panel - Deep Refined Dark */}
                  <div className="lg:w-[60%] p-8 sm:p-12 md:p-24 bg-black/40">
                     <form className="space-y-12 md:space-y-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                           <div className="relative group col-span-2 md:col-span-1">
                              <label className="text-[9px] uppercase tracking-[5px] text-primary/60 font-black mb-4 block group-focus-within:text-primary transition-colors">Elite Identity</label>
                              <input
                                 type="text" name="name" placeholder="Name or Organization" required
                                 onChange={handleChange}
                                 className="w-full bg-transparent border-b border-white/20 py-5 outline-none focus:border-primary transition-all text-white text-sm tracking-widest placeholder:text-white/10"
                              />
                           </div>
                           <div className="relative group col-span-2 md:col-span-1">
                              <label className="text-[9px] uppercase tracking-[5px] text-primary/60 font-black mb-4 block group-focus-within:text-primary transition-colors">Priority Selection</label>
                              <div className="relative">
                                 <select
                                    name="serviceType"
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-white/20 py-5 outline-none focus:border-primary transition-all text-white/80 text-sm tracking-widest appearance-none cursor-pointer"
                                 >
                                    <option className="bg-bg-dark text-white">Room Reservation</option>
                                    <option className="bg-bg-dark text-white">Facilities Enquiry</option>
                                    <option className="bg-bg-dark text-white">Room Service</option>
                                    <option className="bg-bg-dark text-white">Restaurant Enquiry</option>
                                 </select>
                              </div>
                           </div>
                           <div className="relative group col-span-2">
                              <label className="text-[9px] uppercase tracking-[5px] text-primary/60 font-black mb-4 block group-focus-within:text-primary transition-colors">Direct Communication</label>
                              <input
                                 type="text" name="phone" placeholder="WhatsApp Number or International Line" required
                                 onChange={handleChange}
                                 className="w-full bg-transparent border-b border-white/20 py-5 outline-none focus:border-primary transition-all text-white text-sm tracking-widest placeholder:text-white/10"
                              />
                           </div>
                        </div>

                        <div className="relative group">
                           <label className="text-[9px] uppercase tracking-[5px] text-primary/60 font-black mb-4 block group-focus-within:text-primary transition-colors">The Brief / Requirements</label>
                           <textarea
                              name="message" placeholder="Details of your residency, event, or dining request..." rows={2}
                              onChange={handleChange}
                              className="w-full bg-transparent border-b border-white/20 py-5 outline-none focus:border-primary transition-all text-white text-sm tracking-widest placeholder:text-white/10 resize-none hover:border-white/40"
                           ></textarea>
                        </div>

                        <div className="flex pt-6">
                           <motion.a
                              whileHover={{ scale: 1.02, y: -5 }}
                              whileTap={{ scale: 0.98 }}
                              href={generateWhatsAppLink()}
                              target="_blank"
                              className="group relative w-full flex items-center justify-center px-12 py-8 bg-primary text-black text-[11px] tracking-[6px] uppercase font-black overflow-hidden transition-all duration-700 shadow-[0_20px_50px_rgba(200,169,106,0.3)] hover:shadow-[0_30px_70px_rgba(200,169,106,0.5)]"
                           >
                              <span className="relative z-10 text-white">Submit Request</span>
                              {/* Shine Effect Overlay */}
                              <span className="absolute inset-0 w-1/2 h-full bg-white/20 -skew-x-[45deg] -translate-x-[200%] group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out"></span>
                           </motion.a>
                        </div>
                     </form>
                  </div>
               </div>
            </motion.div>
         </div>
      </section>
   );
};

export default Booking;
