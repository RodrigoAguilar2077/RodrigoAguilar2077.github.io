import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Skills({ darkMode }) {
  const { skills } = portfolioData;

  const getProgressWidth = (level) => {
    switch (level.toLowerCase()) {
      case 'avanzado': return 'w-[90%]';
      case 'intermedio': return 'w-[70%]';
      case 'básico': return 'w-[40%]';
      default: return 'w-[50%]';
    }
  };

  const getProgressColor = (level) => {
    switch (level.toLowerCase()) {
      case 'avanzado': return 'bg-gradient-to-r from-brand-purple to-brand-purple-light';
      case 'intermedio': return 'bg-gradient-to-r from-brand-purple-dark to-brand-purple';
      default: return 'bg-gray-400';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full pointer-events-none opacity-20">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-purple/10 blur-[150px] animate-pulse-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-purple mb-2">
            Habilidades
          </h2>
          <h3 className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Mi Stack Tecnológico
          </h3>
          <div className="w-12 h-1 bg-brand-purple mx-auto mt-4 rounded-full" />
        </div>

        {/* Skills Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skills.map((categoryGroup, catIndex) => (
            <motion.div
              key={catIndex}
              variants={itemVariants}
              className={`p-6 rounded-2xl border transition-all duration-300 ${
                darkMode 
                  ? 'bg-dark-secondary border-dark-border hover:border-brand-purple/40 shadow-xl shadow-black/20' 
                  : 'bg-white border-light-border hover:border-brand-purple/30 shadow-md shadow-gray-100'
              }`}
            >
              <h4 className={`text-lg font-bold mb-6 tracking-wide ${
                darkMode ? 'text-brand-purple-light' : 'text-brand-purple'
              }`}>
                {categoryGroup.category}
              </h4>
              
              <div className="space-y-6">
                {categoryGroup.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className={darkMode ? 'text-white' : 'text-gray-800'}>
                        {skill.name}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        darkMode 
                          ? 'bg-dark-accent text-brand-purple-light border border-brand-purple/20' 
                          : 'bg-brand-purple/5 text-brand-purple border border-brand-purple/10'
                      }`}>
                        {skill.level}
                      </span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className={`h-2 w-full rounded-full overflow-hidden ${
                      darkMode ? 'bg-dark-accent' : 'bg-gray-200'
                    }`}>
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full rounded-full"
                      >
                        <div className={`h-full ${getProgressWidth(skill.level)} ${getProgressColor(skill.level)} rounded-full`} />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
