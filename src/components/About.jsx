import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Smartphone, Globe, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About({ darkMode }) {
  const { about } = portfolioData;

  const cards = [
    {
      icon: <Globe size={24} />,
      title: "Desarrollo Web",
      description: "Construcción de aplicaciones web rápidas y escalables con React, optimizadas para SEO y con interfaces de usuario excepcionales."
    },
    {
      icon: <Smartphone size={24} />,
      title: "Desarrollo Móvil",
      description: "Creación de apps nativas fluidas para iOS y Android utilizando Flutter, integradas con Firebase y APIs externas."
    },
    {
      icon: <Cpu size={24} />,
      title: "Wearable",
      description: "Desarrollo de aplicaciones para dispositivos wearables como smartwatches, integrando sensores, geolocalización y comunicación en tiempo real mediante MQTT, HTTP y WebSockets."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-xs font-bold uppercase tracking-widest text-brand-purple mb-2`}>
            Sobre Mí
          </h2>
          <h3 className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Mi Enfoque de Desarrollo
          </h3>
          <div className="w-12 h-1 bg-brand-purple mx-auto mt-4 rounded-full" />
        </div>

        {/* Top Split: Text & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <h4 className={`text-2xl font-bold ${darkMode ? 'text-brand-purple-light' : 'text-brand-purple-dark'}`}>
              {about.title}
            </h4>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {about.description}
            </p>
            <p className={`text-base leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Creo firmemente en el poder de la tecnología para resolver problemas reales de forma elegante. Mi experiencia abarca desde el diseño visual responsivo en el frontend hasta la gestión y procesamiento de flujos de datos en tiempo real provenientes de dispositivos físicos y servidores en la nube.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {about.stats.map((stat, index) => (
              <div 
                key={index} 
                className={`p-6 rounded-2xl border text-center transition-all duration-300 hover:border-brand-purple/40 ${
                  darkMode 
                    ? 'bg-dark-secondary/50 border-dark-border text-white' 
                    : 'bg-white border-light-border text-gray-800'
                }`}
              >
                <p className="text-4xl font-extrabold text-brand-purple mb-2">
                  {stat.value}
                </p>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Cards: Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`p-8 rounded-2xl border transition-all duration-300 flex flex-col group ${
                darkMode 
                  ? 'bg-dark-secondary border-dark-border hover:bg-dark-accent' 
                  : 'bg-white border-light-border hover:bg-light-accent'
              }`}
            >
              <div className={`p-4 rounded-xl w-fit mb-6 transition-all duration-300 ${
                darkMode 
                  ? 'bg-brand-purple/10 text-brand-purple-light group-hover:bg-brand-purple/20' 
                  : 'bg-brand-purple/5 text-brand-purple group-hover:bg-brand-purple/15'
              }`}>
                {card.icon}
              </div>
              <h5 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {card.title}
              </h5>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
