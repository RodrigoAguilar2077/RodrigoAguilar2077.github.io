import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Image imports
import smarthomeIot from '../assets/smarthome_iot.png';
import ecorouteApp from '../assets/ecoroute_app.png';
import agritechTelemetry from '../assets/agritech_telemetry.png';
import devflowKanban from '../assets/devflow_kanban.png';

const projectImages = {
  smarthome_iot_dashboard: smarthomeIot,
  ecoroute_mobile_app: ecorouteApp,
  agritech_telemetry_grid: agritechTelemetry,
  devflow_kanban_board: devflowKanban,
};

export default function Projects({ darkMode }) {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('Todos');

  const categories = ['Todos', 'Web', 'Móvil', 'IoT'];

  const filteredProjects = filter === 'Todos'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-purple mb-2">
            Proyectos
          </h2>
          <h3 className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Mis Creaciones Recientes
          </h3>
          <div className="w-12 h-1 bg-brand-purple mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Filter Tabs */}
        <div className="flex justify-center items-center gap-3 md:gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/20'
                  : darkMode
                    ? 'bg-dark-secondary hover:bg-dark-accent text-gray-300 border border-dark-border'
                    : 'bg-white hover:bg-light-accent text-gray-600 border border-light-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid with AnimatePresence */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className={`rounded-2xl border overflow-hidden flex flex-col group transition-all duration-300 ${
                  darkMode 
                    ? 'bg-dark-secondary border-dark-border hover:border-brand-purple/40 shadow-xl shadow-black/20' 
                    : 'bg-white border-light-border hover:border-brand-purple/30 shadow-md shadow-gray-100'
                }`}
              >
                {/* Image Wrap */}
                <div className="relative overflow-hidden aspect-video bg-dark-accent">
                  <img
                    src={projectImages[project.image]}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white text-xs font-semibold uppercase tracking-wider bg-brand-purple/80 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {project.title}
                  </h4>
                  
                  <p className={`text-sm leading-relaxed mb-6 flex-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          darkMode 
                            ? 'bg-dark-accent text-brand-purple-light' 
                            : 'bg-brand-purple/5 text-brand-purple'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className={`flex items-center justify-between pt-4 border-t ${
                    darkMode ? 'border-dark-border' : 'border-light-border'
                  }`}>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 text-sm font-semibold transition-all hover:text-brand-purple ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                      Código
                    </a>
                    
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold text-brand-purple hover:text-brand-purple-light transition-all"
                    >
                      <ExternalLink size={16} />
                      Demo en vivo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
