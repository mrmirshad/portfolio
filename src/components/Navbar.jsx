import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const navLinks = [
    { name: "ABOUT", href: "#about" },
    { name: "PROJECTS", href: "#projects" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="fixed bottom-[75px] right-12 flex flex-col items-center gap-9 z-50 hidden md:flex">
      {/* Logo Container */}
      <a href="#" className="mb-4 flex items-center justify-center w-12 group">
        <motion.img
          src="/logo2.png"
          alt="Logo"
          className="h-36 w-auto max-w-none object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] brightness-90 group-hover:brightness-100 transition-all duration-300"
          initial={{ rotate: 90 }}
          whileHover={{ rotate: 0, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        />
      </a>
      <div className="flex flex-col gap-14 items-center">
        {navLinks.map((item) => (
          <div key={item.name} className="relative flex items-center">
            <a
              href={item.href}
              className="text-[10px] font-bold tracking-[0.5em] text-gray-400 uppercase writing-mode-vertical hover:text-white transition-all transform hover:scale-110"
            >
              {item.name}
            </a>
            {/* PERFECT RED LINE */}
            {item.name === "PROJECTS" && (
              <div className="absolute left-[140%] top-1/2 -translate-y-1/2 flex items-center justify-center">

                {/* Glow (very subtle) */}
                <motion.div
                  className="absolute w-[4px] h-44 bg-red-600/60 blur-sm"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />

                {/* Sharp center line */}
                <div className="w-[1px] h-40 bg-red-500"></div>

                {/* Fade top */}
                <div className="absolute top-0 w-[1px] h-10 bg-gradient-to-b from-transparent to-red-500"></div>

                {/* Fade bottom */}
                <div className="absolute bottom-0 w-[1px] h-10 bg-gradient-to-t from-transparent to-red-500"></div>

              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
};
export default Navbar;

