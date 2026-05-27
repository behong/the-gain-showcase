'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';

export default function Home() {
  const [lang, setLang] = useState<'ko' | 'en'>('ko');
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState<Date | null>(null);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => setTime(new Date()), 50);
    return () => clearInterval(interval);
  }, []);

  const dict = {
    ko: {
      title: "UNIQPROJECTS SHOWCASE",
      accessLink: "시스템 접속",
    },
    en: {
      title: "UNIQPROJECTS SHOWCASE",
      accessLink: "ACCESS LINK",
    }
  };

  const t = dict[lang];

  if (!mounted) return null;

  return (
    <main className="min-h-screen text-white overflow-x-hidden relative selection:bg-purple-500/50">
      
      {/* Language Toggle */}
      <div className="fixed top-6 right-6 lg:top-10 lg:right-10 z-50 flex items-center gap-3 font-cyber backdrop-blur-md bg-black/30 p-2 border border-cyan-500/30 rounded-sm shadow-[0_0_15px_rgba(0,243,255,0.2)]">
        <button 
          onClick={() => setLang('ko')}
          className={`px-3 py-1 border transition-all duration-300 ${lang === 'ko' ? 'border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(0,243,255,0.8)] bg-cyan-900/50' : 'border-transparent text-neutral-500 hover:text-cyan-400 hover:border-cyan-500/30'}`}
        >
          KO
        </button>
        <span className="text-neutral-600 font-bold">/</span>
        <button 
          onClick={() => setLang('en')}
          className={`px-3 py-1 border transition-all duration-300 ${lang === 'en' ? 'border-pink-500 text-pink-300 shadow-[0_0_10px_rgba(255,0,255,0.8)] bg-pink-900/50' : 'border-transparent text-neutral-500 hover:text-pink-400 hover:border-pink-500/30'}`}
        >
          EN
        </button>
      </div>

      {/* Fog & Depth Background */}
      <div className="fog-container" />
      
      {/* Dynamic Dust Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.2,
            boxShadow: '0 0 10px #00f3ff, 0 0 20px #ff00ff'
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.2, 0.8, 0.2]
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Main Content Area */}
      <div className="relative z-10 p-6 md:p-12 min-h-screen flex flex-col">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex justify-center mb-16 mt-16 md:mt-8"
        >
          <div className="neon-title-box">
            <h1 className="font-cyber text-3xl md:text-5xl lg:text-7xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-300 drop-shadow-[0_0_15px_rgba(0,243,255,0.8)] uppercase text-center">
              {t.title}
            </h1>
          </div>
        </motion.div>

        {/* Project Vertical Panels (Showcase Structure) */}
        <div className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 pb-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9, y: 100 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.2, type: "spring", stiffness: 100 }}
              className={`glass-box p-6 md:p-8 rounded-sm group flex flex-col justify-between ${
                project.highlight ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              {/* Internal Hologram Frame */}
              <div className="absolute inset-2 border border-cyan-500/20 pointer-events-none group-hover:border-pink-500/40 transition-colors z-20" />
              
              {/* Crystal / Rough Texture at Bottom */}
              <div className="crystal-cluster z-20" />

              {/* Decorative Wires */}
              <div className="wire w-[2px] h-32 -left-3 top-10 z-20" />
              <div className="wire h-[2px] w-24 -top-3 right-10 bg-cyan-500 shadow-[0_0_8px_cyan] z-20" />

              <div className="relative z-20">
                {/* Project Image Header */}
                <div className="relative w-full h-40 md:h-56 mb-6 overflow-hidden border border-cyan-500/30 group-hover:border-pink-500/50 transition-colors">
                  {/* Cyberpunk Color Overlay (Cyan/Pink mix blend) */}
                  <div className="absolute inset-0 bg-cyan-900/30 mix-blend-overlay z-10 group-hover:bg-pink-900/30 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02010a] via-transparent to-transparent z-10" />
                  
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover filter grayscale-[30%] contrast-[120%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
                  />
                  
                  {/* Icon Overlay inside image */}
                  <div className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-md p-2 border border-cyan-500/50">
                    <span className="text-3xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] animate-pulse">
                      {project.icon}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <h3 className="font-cyber text-hologram text-2xl md:text-3xl font-bold uppercase tracking-wider mb-4">
                  {project.title}
                </h3>
                <p className="text-cyan-100 text-base md:text-lg leading-relaxed mb-6 border-l-2 border-pink-500/50 pl-4 bg-gradient-to-r from-pink-500/10 to-transparent py-2 min-h-[60px] md:min-h-[80px]">
                  {project.description[lang]}
                </p>
              </div>
              
              <div className="mt-auto relative z-20">
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-cyber px-3 py-1 text-[10px] md:text-xs font-bold border border-cyan-500/40 text-cyan-300 bg-black/50 group-hover:border-pink-500/60 group-hover:text-pink-300 transition-all tracking-widest uppercase shadow-[inset_0_0_10px_rgba(0,243,255,0.2)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-cyber relative inline-flex items-center justify-center text-xs md:text-sm font-bold text-white border border-cyan-400/50 bg-cyan-900/40 hover:bg-pink-600 hover:border-pink-400 hover:shadow-[0_0_30px_rgba(255,0,255,0.8)] px-6 py-3 uppercase tracking-[0.2em] transition-all overflow-hidden"
                  >
                    <span className="relative z-10">{t.accessLink} <span className="ml-2 text-lg leading-none animate-ping">↗</span></span>
                    {/* Hover scanline effect */}
                    <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}

          {/* Holographic Clock Widget (Empty space filler) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 100 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: projects.length * 0.2, type: "spring", stiffness: 100 }}
            className="glass-box p-6 md:p-8 rounded-sm group flex flex-col justify-center items-center relative min-h-[300px] overflow-hidden"
          >
            {/* 3D Rotating Rings (Hologram) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-500" style={{ perspective: '1000px' }}>
              <motion.div 
                animate={{ rotateX: 360, rotateY: 180 }} 
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute w-40 h-40 border-2 border-dashed border-cyan-500/50 rounded-full shadow-[0_0_15px_rgba(0,243,255,0.4)]" 
              />
              <motion.div 
                animate={{ rotateY: 360, rotateZ: 360 }} 
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-56 h-56 border border-pink-500/30 rounded-full shadow-[inset_0_0_20px_rgba(255,0,255,0.2)]" 
              />
              <motion.div 
                animate={{ rotateZ: -360, rotateX: -180 }} 
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute w-32 h-32 border-[4px] border-dotted border-cyan-300/60 rounded-full" 
              />
            </div>

            {/* Clock Text */}
            <div className="relative z-10 text-center font-cyber flex flex-col items-center justify-center h-full w-full">
              <div className="text-xs text-pink-400 mb-4 tracking-[0.3em] uppercase bg-pink-900/30 px-3 py-1 border border-pink-500/30 rounded-sm">
                SYS_CORE_CLOCK
              </div>
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-400 drop-shadow-[0_0_15px_rgba(0,243,255,0.8)] tracking-wider">
                {time ? time.toLocaleTimeString('en-US', { hour12: false }) : "00:00:00"}
              </div>
              <div className="text-sm text-cyan-200 mt-2 font-mono tracking-widest opacity-80">
                {time ? `MS_${time.getMilliseconds().toString().padStart(3, '0')}` : "MS_000"}
              </div>
              <div className="mt-8 flex items-center justify-center gap-3 border-t border-cyan-500/30 pt-4 w-full">
                <div className="w-2 h-2 rounded-full bg-pink-500 animate-ping shadow-[0_0_8px_#ff00ff]" />
                <span className="text-xs text-pink-300 tracking-[0.2em] font-bold">NETWORK_SYNC_OK</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}