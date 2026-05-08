import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="relative min-h-screen bg-[#0d0d0d] flex items-center justify-center py-24 px-6 overflow-hidden">
      
      {/* Background Decorative Layer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] text-white/5 font-black uppercase tracking-tighter select-none pointer-events-none z-0">
        JOIN ME
      </div>

      <div className="container mx-auto max-w-lg md:max-w-4xl grid md:grid-cols-2 gap-16 items-center z-10">
        
        {/* Contact Info (Cinematic) */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 1 }}
           className="space-y-12"
        >
          <div className="space-y-4">
             <div className="flex items-center gap-4">
                <div className="w-12 h-[2px] bg-red-600"></div>
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic">
                  LET US <br/> 
                  <span className="text-yellow-600 font-serif not-italic tracking-[-0.05em] translate-x-10 block"> COLLIDE </span>
                </h2>
             </div>
             <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed">
               Merging forces to create something legendary. My katana of code is ready to serve.
             </p>
          </div>

          <div className="space-y-6">
             <div className="group cursor-pointer">
                <span className="text-red-700 text-xs font-black tracking-widest uppercase block mb-1">Email Dispatch</span>
                <p className="text-2xl md:text-4xl font-black text-white group-hover:text-yellow-600 transition-colors">irshad@cinematic.co</p>
             </div>
             
             <div className="group cursor-pointer">
                <span className="text-red-700 text-xs font-black tracking-widest uppercase block mb-1">Location Base</span>
                <p className="text-2xl md:text-4xl font-black text-white group-hover:text-yellow-600 transition-colors">Tokoyo Digital, Earth</p>
             </div>
          </div>
          
          <div className="flex gap-8 pt-8 border-t border-gray-800">
             {['GitHub', 'Dribbble', 'LinkedIn'].map((social) => (
               <a key={social} href="#" className="text-xs font-bold tracking-[0.4em] text-gray-500 uppercase hover:text-red-600 transition-colors">
                  {social}
               </a>
             ))}
          </div>
        </motion.div>

        {/* Contact Form (Styled) */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.3 }}
           className="relative bg-white/5 backdrop-blur-3xl p-10 md:p-14 border border-white/10"
        >
           {/* Corner Accents */}
           <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-red-600"></div>
           <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-red-600"></div>

           <form className="space-y-8">
              <div className="group relative">
                <label className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-500 group-focus-within:text-yellow-600 transition-colors">NAME SIGNAL</label>
                <input 
                  type="text" 
                  placeholder="The Ronin" 
                  className="w-full bg-transparent border-b-2 border-gray-800 focus:border-red-600 outline-none pt-4 pb-2 transition-colors uppercase font-black tracking-widest" 
                />
              </div>

              <div className="group relative">
                <label className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-500 group-focus-within:text-yellow-600 transition-colors">COMM CHANNEL (EMAIL)</label>
                <input 
                  type="email" 
                  placeholder="ronin@way.info" 
                  className="w-full bg-transparent border-b-2 border-gray-800 focus:border-red-600 outline-none pt-4 pb-2 transition-colors uppercase font-black tracking-widest" 
                />
              </div>

              <div className="group relative">
                <label className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-500 group-focus-within:text-yellow-600 transition-colors">YOUR QUEST</label>
                <textarea 
                  rows="3"
                  placeholder="I seek a digital master for..." 
                  className="w-full bg-transparent border-b-2 border-gray-800 focus:border-red-600 outline-none pt-4 pb-2 transition-colors uppercase font-black tracking-widest" 
                />
              </div>

              <button className="group relative w-full h-16 bg-red-600 overflow-hidden font-black uppercase flex items-center justify-center tracking-widest hover:bg-white hover:text-[#0d0d0d] transition-all duration-300">
                 <span className="relative z-10">SEND SIGNAL</span>
                 <div className="absolute inset-0 bg-yellow-600 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500"></div>
              </button>
           </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
