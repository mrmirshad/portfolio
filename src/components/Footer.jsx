import React from "react";

const Footer = () => {
  return (
    <footer className="relative bg-[#070707] py-20 px-6 border-t border-white/5 overflow-hidden">
      
      {/* Background Decorative Layer (Large Outline Text) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-[30vw] font-black text-white/5 uppercase select-none pointer-events-none whitespace-nowrap z-0">
        MARCH ON
      </div>

      <div className="container mx-auto grid md:grid-cols-3 gap-16 relative z-10">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <h2 className="text-4xl font-black text-white italic">
              IR<span className="text-yellow-600 not-italic uppercase font-serif tracking-tighter">SHAD</span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm max-w-xs leading-relaxed font-light">
            Modern digital experience engineered with absolute precision and samurai spirit.
            Building from the ground up to the edge.
          </p>
          <div className="flex gap-6 mt-4 opacity-50">
             {/* Simple Icons (SVGs abbreviated) */}
             <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-all">FB</div>
             <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-all">TW</div>
             <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-all">IG</div>
          </div>
        </div>

        <div className="space-y-6 md:ml-auto">
          <h4 className="text-xs font-black tracking-[0.4em] uppercase text-red-600">MISSION</h4>
          <ul className="space-y-3">
             {['Code Mastery', 'Design UI', 'Branding', 'Strategic Thinking'].map((item) => (
                <li key={item} className="text-white text-sm font-bold tracking-widest uppercase hover:text-yellow-600 transition-colors cursor-pointer">{item}</li>
             ))}
          </ul>
        </div>

        <div className="space-y-6 md:ml-auto">
           <h4 className="text-xs font-black tracking-[0.4em] uppercase text-red-600">STATIONS</h4>
           <div className="text-white space-y-2">
              <p className="text-sm font-bold uppercase tracking-widest text-shadow-hero">Osaka Digital Hub</p>
              <p className="text-xs text-gray-500 font-medium">Street 102, Digital District</p>
              <p className="text-xs text-gray-500 font-medium">+100 200 300 400</p>
           </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-32 border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center z-10 relative">
         <p className="text-[10px] font-black tracking-[0.5em] text-gray-600 mb-4 md:mb-0 uppercase">© 2024 IRSHAD - ALL RIGHTS RESERVED IN BLOODY CODE.</p>
         <div className="flex gap-8">
            <span className="text-[10px] font-black tracking-[0.5em] text-gray-600 uppercase hover:text-white transition-colors cursor-pointer">PRIVACY SCROLL</span>
            <span className="text-[10px] font-black tracking-[0.5em] text-gray-600 uppercase hover:text-white transition-colors cursor-pointer">TERMS OF HONOR</span>
         </div>
      </div>
    </footer>
  );
};

export default Footer;
