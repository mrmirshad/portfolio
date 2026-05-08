import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const styles = {
    bgDeveloper: {
      position: "absolute",
      left: "88px",
      top: 0,
      height: "100%",
      display: "flex",
      alignItems: "center",
      pointerEvents: "none",
      userSelect: "none",
      zIndex: 1,
      overflow: "hidden",
    },
    bgDeveloperText: {
      writingMode: "vertical-rl",
      textOrientation: "mixed",
      transform: "rotate(180deg)",
      fontSize: "clamp(90px, 15vw, 180px)",
      fontWeight: 900,
      color: "rgba(255,255,255,0.055)",
      letterSpacing: "-0.01em",
      lineHeight: 1,
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    },
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-end overflow-hidden bg-[#0d0d0d]">

      {/* BG watermark DEVELOPER (vertical) */}
      <div style={styles.bgDeveloper}>
        <span style={styles.bgDeveloperText}>IRSHAD</span>
      </div>

      {/* Japanese Characters (Middle Ground) 
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 select-none">
        <span className="text-[25vw] text-white/5 mix-blend-overlay whitespace-nowrap font-serif opacity-30">
          デジタル侍
        </span>
      </div>*/}

      {/* Portrait (Main Focus) */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative w-full md:w-[70%] h-full flex items-center justify-end z-20 pointer-events-none md:pointer-events-auto"
      >
        <div className="relative w-full h-full grayscale hover:grayscale-0 transition-all duration-700">
          {/* Hero Image from Public folder */}
          <img
            src="/profile.png"
            alt="Irshad Developer Samurai Portrait"
            className="w-full h-full object-cover grayscale contrast-125 brightness-75 transform scale-x-[-1] transition-all duration-1000"
          />

          {/* Cinematic Gradient Fade (Left side and bottom) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/40 to-transparent"></div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0d0d0d] to-transparent"></div>
        </div>
      </motion.div>

      {/* Foreground Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute bottom-44 left-10 md:left-64 text-left z-30"
      >
        <span className="text-red-600 font-bold tracking-[0.5em] text-xs mb-2 block animate-pulse">
          AVAILABLE FOR HIRE
        </span>
        <h1 className="text-7xl md:text-8xl font-black tracking-[0.1em] text-white drop-shadow-2xl">
          DEVELOPER<span className="text-red-600">.</span>
        </h1>
        <div className="flex items-center gap-6 mt-4">
          <div className="w-16 h-[2.5px] bg-red-600"></div>
          <p className="text-sm md:text-md font-bold tracking-[0.4em] text-gray-300 uppercase">
            FULLSTACK DEVELOPER <span className="text-red-600">&</span> DIGITAL SAMURAI
          </p>
        </div>
      </motion.div>

      {/* Decorative Red Line (Sidebar-like) */}
      <div className="absolute top-0 right-0 w-1 h-full bg-red-600/30 overflow-hidden hidden md:block">
        <motion.div
          className="w-full bg-red-600 h-1/4"
          style={{ y: y2 }}
        />
      </div>

    </section>
  );
};

export default Hero;
