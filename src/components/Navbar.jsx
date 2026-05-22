import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Inicio', id: 'home' },
    { label: 'Sobre mí', id: 'about' },
    { label: 'Habilidades', id: 'skills' },
    { label: 'Proyectos', id: 'projects' },
    { label: 'Contacto', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? darkMode ? 'glass shadow-lg py-3' : 'glass-light shadow-md py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => handleNavClick('home')}
          className="text-2xl font-bold tracking-wider cursor-pointer bg-gradient-to-r from-brand-purple to-brand-purple-light bg-clip-text text-transparent"
        >
          RA.
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-medium transition-all duration-300 hover:text-brand-purple cursor-pointer relative py-1 ${
                activeSection === item.id 
                  ? darkMode ? 'text-brand-purple-light font-semibold' : 'text-brand-purple font-semibold'
                  : darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-purple rounded-full" />
              )}
            </button>
          ))}

          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              darkMode ? 'hover:bg-dark-accent text-amber-400' : 'hover:bg-light-accent text-brand-purple-dark'
            }`}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle & Menu Wrapper */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              darkMode ? 'text-amber-400' : 'text-brand-purple-dark'
            }`}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg cursor-pointer ${
              darkMode ? 'text-gray-300 hover:bg-dark-accent' : 'text-gray-600 hover:bg-light-accent'
            }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className={`absolute top-full left-0 w-full md:hidden transition-all duration-300 border-t ${
          darkMode 
            ? 'bg-dark-secondary border-dark-border' 
            : 'bg-white border-light-border'
        } shadow-xl py-6 px-6 flex flex-col gap-4`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left text-lg py-2 font-medium transition-all ${
                activeSection === item.id 
                  ? 'text-brand-purple font-semiboldpl-2 border-l-2 border-brand-purple' 
                  : darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
