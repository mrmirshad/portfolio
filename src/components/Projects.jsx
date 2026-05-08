import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Katana Dashboard",
    category: "Full Stack Development",
    image: "/project1.png",
    description: "A precision interface for strategic data visualization with red analytics."
  },
  {
    title: "Oni Luxury Brand",
    category: "Branding & Web Design",
    image: "/project2.png",
    description: "A high-end cinematic experience for a Japanese-inspired luxury lifestyle brand."
  },
  {
    title: "Ronin App Engine",
    category: "System Architecture",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
    description: "A serverless middleware system built for high-performance and absolute autonomy."
  }
];

const Projects = () => {
  return (
    <section id="projects" className="relative min-h-screen bg-[#070707] py-24 md:py-32 px-6 overflow-hidden">
      
      {/* Background Japanese Letters */}
      <div className="absolute top-1/4 right-0 text-[30vw] text-white/5 font-black -z-0 pointer-events-none transform translate-x-1/2">
        プロジェクト
      </div>

      <div className="container mx-auto z-10 relative">
        <header className="mb-20">
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1 }}
            className="w-32 h-[1px] bg-red-600 mb-6 origin-left"
          />
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">
            MY <span className="text-yellow-600 italic">ARSENAL</span>
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group relative h-[600px] bg-gray-900 overflow-hidden cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105 group-hover:brightness-100"
              />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              
              <div className="absolute bottom-10 left-10 right-10 flex flex-col items-start translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-yellow-600 text-xs font-bold tracking-[0.3em] uppercase mb-2">
                  {project.category}
                </span>
                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-red-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                  {project.description}
                </p>
                <div className="w-0 h-[2px] bg-red-600 mt-6 group-hover:w-full transition-all duration-700"></div>
              </div>

              {/* Cinematic Corner Accents */}
              <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-red-600/30 group-hover:border-red-600 transition-colors"></div>
              <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-red-600/30 group-hover:border-red-600 transition-colors"></div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
