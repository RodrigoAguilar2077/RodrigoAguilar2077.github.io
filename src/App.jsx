import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { portfolioData } from './data/portfolioData';

export default function App() {
  // Default to dark mode as requested (purple + black theme is awesome!)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('portfolio-theme', JSON.stringify(darkMode));
    
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-dark-primary text-dark-text-main' : 'bg-light-primary text-light-text-main'
    }`}>
      {/* Navigation */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Sections */}
      <main className="space-y-12">
        <Hero darkMode={darkMode} />
        <div className={`border-t ${darkMode ? 'border-dark-border/40' : 'border-light-border/40'}`} />
        <About darkMode={darkMode} />
        <div className={`border-t ${darkMode ? 'border-dark-border/40' : 'border-light-border/40'}`} />
        <Skills darkMode={darkMode} />
        <div className={`border-t ${darkMode ? 'border-dark-border/40' : 'border-light-border/40'}`} />
        <Projects darkMode={darkMode} />
        <div className={`border-t ${darkMode ? 'border-dark-border/40' : 'border-light-border/40'}`} />
        <Contact darkMode={darkMode} />
      </main>

      {/* Footer */}
      <footer className={`py-12 border-t text-center transition-all ${
        darkMode ? 'bg-dark-secondary border-dark-border text-gray-500' : 'bg-gray-50 border-light-border text-gray-500'
      }`}>
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="text-sm font-semibold tracking-wider bg-gradient-to-r from-brand-purple to-brand-purple-light bg-clip-text text-transparent">
            Rodrigo Aguilar Flores
          </p>
          <p className="text-xs">
            © {new Date().getFullYear()} — Diseñado y desarrollado con React, Vite y TailwindCSS v4.
          </p>
        </div>
      </footer>
    </div>
  );
}
