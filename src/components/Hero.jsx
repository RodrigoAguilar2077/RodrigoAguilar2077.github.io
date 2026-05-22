import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ darkMode }) {
  const { name, role, bio, contact } = portfolioData;

  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Decorative Glow Spheres */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-brand-purple/20 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-brand-purple-dark/15 blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        {/* Floating Mini Icon/Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 ${
            darkMode 
              ? 'bg-brand-purple/10 border border-brand-purple/20 text-brand-purple-light' 
              : 'bg-brand-purple/5 border border-brand-purple/10 text-brand-purple-dark'
          }`}
        >
          <Cpu size={14} className="animate-pulse" />
          Software Developer
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className={`text-5xl md:text-7xl font-extrabold tracking-tight mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Hola, soy <span className="bg-gradient-to-r from-brand-purple via-brand-purple-light to-brand-purple-dark bg-clip-text text-transparent text-glow">{name}</span>
        </motion.h1>

        {/* Role subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`text-xl md:text-3xl font-medium mb-6 ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}
        >
          {role}
        </motion.h2>

        {/* Short Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`max-w-2xl mx-auto text-base md:text-lg mb-10 leading-relaxed ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          {bio}
        </motion.p>

        {/* Actions buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => handleScroll('projects')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-purple hover:bg-brand-purple-dark text-white font-semibold transition-all duration-300 shadow-lg shadow-brand-purple/25 hover:shadow-brand-purple/40 flex items-center justify-center gap-2 cursor-pointer group"
          >
            Ver Proyectos
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
          
          <button
            onClick={() => handleScroll('contact')}
            className={`w-full sm:w-auto px-8 py-4 rounded-full font-semibold transition-all duration-300 border flex items-center justify-center gap-2 cursor-pointer ${
              darkMode 
                ? 'border-dark-border bg-dark-secondary hover:bg-dark-accent text-white' 
                : 'border-light-border bg-white hover:bg-light-accent text-gray-800'
            }`}
          >
            Contáctame
          </button>
        </motion.div>

        {/* Social Icons Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex items-center justify-center gap-6 mt-16"
        >
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 flex items-center justify-center ${
              darkMode 
                ? 'border-dark-border text-gray-400 hover:text-white hover:border-brand-purple' 
                : 'border-light-border text-gray-600 hover:text-brand-purple hover:border-brand-purple'
            }`}
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 flex items-center justify-center ${
              darkMode 
                ? 'border-dark-border text-gray-400 hover:text-white hover:border-brand-purple' 
                : 'border-light-border text-gray-600 hover:text-brand-purple hover:border-brand-purple'
            }`}
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
        </motion.div>
      </div>

      {/* Background Animated Floating Graphic Element */}
      <div className="absolute right-1/12 bottom-1/8 hidden lg:block animate-float">
        <div className={`p-6 rounded-2xl glass ${
          darkMode ? 'border-brand-purple/20' : 'bg-white/40 border-black/5'
        } backdrop-blur-md max-w-xs shadow-2xl`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-brand-purple/20 text-brand-purple-light">
              <Cpu size={24} />
            </div>
            <div>
              <p className={`text-xs font-bold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>ESTADO DE HARDWARE</p>
              <h4 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Dispositivo IoT</h4>
            </div>
          </div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            Conectado & Transmitiendo
          </div>
        </div>
      </div>
    </section>
  );
}
