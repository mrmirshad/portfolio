import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const About = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const skills = [
    { label: "React", level: 90 },
    { label: "Next.js", level: 85 },
    { label: "TypeScript", level: 80 },
    { label: "Node.js", level: 78 },
    { label: "PostgreSQL", level: 72 },
    { label: "Tailwind CSS", level: 92 },
  ];

  const stats = [
    { value: "1+", label: "Year of Mastery" },
    { value: "5+", label: "Projects Forged" },
    { value: "2", label: "Stacks Wielded" },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen w-full bg-[#0a0a0a] flex items-center justify-center py-28 overflow-hidden"
    >
      {/* ── Atmospheric blobs ── */}
      <motion.div
        style={{ y: bgY }}
        className="absolute top-[-80px] right-[-60px] w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(153,27,27,0.08) 0%, transparent 70%)",
        }}
      />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, rgba(161,117,5,0.06) 0%, transparent 70%)" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-red-900/20 to-transparent pointer-events-none z-0" />

      {/* ── Noise grain overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
        }}
      />

      {/* ── Vertical sidebar accent ── */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-8 pointer-events-none z-10">
        <span
          className="text-[9px] tracking-[0.6em] font-bold text-red-900/60 uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          BUSHIDO
        </span>
        <div className="w-[1px] h-28 bg-gradient-to-b from-red-900/40 to-transparent" />
        <span
          className="text-[9px] tracking-[0.6em] font-bold text-yellow-800/40 uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          CODE · CRAFT · HONOR
        </span>
      </div>

      {/* ── Right sidebar ── */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-8 pointer-events-none z-10">
        <div className="w-[1px] h-28 bg-gradient-to-b from-yellow-800/30 to-transparent" />
        <span
          className="text-[9px] tracking-[0.6em] font-bold text-gray-700 uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          FULL STACK
        </span>
      </div>

      {/* ── Main Content Grid ── */}
      <div className="container mx-auto px-6 md:px-20 lg:px-28 z-10 max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid lg:grid-cols-2 gap-20 items-start"
        >

          {/* ── LEFT COLUMN ── */}
          <div className="space-y-10">

            {/* Eyebrow */}
            <motion.div variants={itemVariants}>
              <span className="text-red-700 text-[11px] font-black tracking-[0.55em] uppercase block mb-3">
                THE PHILOSOPHY
              </span>
              <h2 className="font-black text-white leading-[0.9] mb-4"
                style={{ fontSize: "clamp(3.5rem, 8vw, 6.5rem)", fontFamily: "'Bebas Neue', 'Impact', sans-serif", letterSpacing: "0.02em" }}
              >
                BUSHIDO<br />
                <span className="text-yellow-500">MODERN</span>
              </h2>
              <div className="flex items-center gap-4 mt-4">
                <div className="w-14 h-[3px] bg-red-600" />
                <div className="w-4 h-[3px] bg-yellow-600/60" />
                <div className="w-2 h-[3px] bg-gray-700" />
              </div>
            </motion.div>

            {/* Motto */}
            <motion.div variants={itemVariants}
              className="border-l-2 border-red-800/60 pl-6 py-1"
            >
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-light italic">
                "Code with discipline. Build with honor. Ship with purpose."
              </p>
            </motion.div>

            {/* Stats row */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-6 pt-2">
              {stats.map((stat, i) => (
                <div key={i} className="relative group">
                  <div className="absolute inset-0 bg-red-950/0 group-hover:bg-red-950/20 rounded transition-colors duration-500" />
                  <div className="relative border border-gray-800 group-hover:border-red-900/50 rounded p-4 transition-colors duration-500 text-center">
                    <span className="block text-3xl font-black text-yellow-500 leading-none mb-1"
                      style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                    >
                      {stat.value}
                    </span>
                    <span className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase font-bold">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Skills bars */}
            <motion.div variants={itemVariants} className="space-y-4 pt-2">
              <h4 className="text-yellow-600 font-bold tracking-[0.4em] text-[10px] uppercase mb-6">
                Arsenal of Mastery
              </h4>
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-400 text-xs tracking-widest uppercase font-bold group-hover:text-white transition-colors duration-300">
                      {skill.label}
                    </span>
                    <span className="text-red-700 text-[10px] font-black">{skill.level}%</span>
                  </div>
                  <div className="w-full h-[2px] bg-gray-800 relative overflow-hidden rounded-full">
                    <motion.div
                      className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-700 to-yellow-600"
                      initial={{ width: "0%" }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="space-y-10 lg:pt-16">

            {/* Identity card */}
            <motion.div variants={itemVariants} className="relative">
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-red-700/60" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-yellow-600/40" />
              <div className="bg-white/[0.02] border border-gray-800/80 rounded p-8 space-y-2 backdrop-blur-sm">
                <span className="text-[10px] text-red-700 tracking-[0.5em] uppercase font-black block mb-4">
                  Identity
                </span>
                <h3 className="text-white font-black text-3xl md:text-4xl leading-tight"
                  style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", letterSpacing: "0.04em" }}
                >
                  M.R.M IRSHAD
                </h3>
                <p className="text-yellow-500/80 text-xs tracking-[0.4em] uppercase font-bold">
                  Full Stack Developer · ICT Undergraduate
                </p>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div variants={itemVariants} className="space-y-5">
              <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                A digital architect walking both worlds — the visual precision of the
                <span className="text-white font-semibold"> frontend</span> and the structural
                discipline of the <span className="text-white font-semibold">backend</span>.
                Built with React, Next.js, and TypeScript on one side; Node.js and PostgreSQL on the other.
              </p>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                Forged real-world projects including a medical management system and
                product-based applications — handling authentication flows, database architecture,
                and API development from the ground up. Every line of code written with intention.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                One year of battle-tested experience. A lifetime of sharpening the blade.
              </p>
            </motion.div>

            {/* Two-column tech grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6 pt-2">
              {[
                {
                  label: "Frontend Techniques",
                  items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
                  accent: "text-yellow-600",
                },
                {
                  label: "Backend Arsenal",
                  items: ["Node.js", "PostgreSQL", "REST APIs", "Auth Systems"],
                  accent: "text-red-600",
                },
              ].map((col) => (
                <div key={col.label} className="space-y-3">
                  <h4 className={`${col.accent} font-bold tracking-[0.35em] text-[10px] uppercase`}>
                    {col.label}
                  </h4>
                  <ul className="space-y-1">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-gray-600 inline-block" />
                        <span className="text-gray-400 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>

            {/* CTA row */}
            <motion.div variants={itemVariants} className="flex items-center gap-6 pt-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 bg-red-700 hover:bg-red-600 text-white text-xs font-black tracking-[0.3em] uppercase px-7 py-3 transition-colors duration-300"
              >
                View Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 border border-gray-700 hover:border-yellow-600/60 text-gray-400 hover:text-yellow-500 text-xs font-black tracking-[0.3em] uppercase px-7 py-3 transition-all duration-300"
              >
                Contact
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ── Bottom decorative rule ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-900/30 to-transparent pointer-events-none z-0" />
    </section>
  );
};

export default About;