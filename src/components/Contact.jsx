import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact({ darkMode }) {
  const { contact } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Por favor, completa todos los campos.');
      return;
    }
    
    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    setIsSubmitting(true);
    
    // Mock API call to simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-purple mb-2">
            Contacto
          </h2>
          <h3 className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            ¿Tienes un Proyecto en Mente?
          </h3>
          <div className="w-12 h-1 bg-brand-purple mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div>
              <h4 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Hablemos sobre tu idea
              </h4>
              <p className={`leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Si estás buscando un desarrollador para crear una aplicación web, integrar dispositivos IoT, desarrollar una app móvil interactiva o simplemente conversar sobre tecnología, ¡escríbeme! Te responderé lo antes posible.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className={`p-3.5 rounded-xl border ${
                  darkMode ? 'bg-dark-secondary border-dark-border text-brand-purple-light' : 'bg-brand-purple/5 text-brand-purple border-brand-purple/10'
                }`}>
                  <Mail size={20} />
                </div>
                <div>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Correo electrónico</p>
                  <a href={`mailto:${contact.email}`} className={`font-semibold transition-all hover:text-brand-purple ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className={`p-3.5 rounded-xl border ${
                  darkMode ? 'bg-dark-secondary border-dark-border text-brand-purple-light' : 'bg-brand-purple/5 text-brand-purple border-brand-purple/10'
                }`}>
                  <MapPin size={20} />
                </div>
                <div>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Ubicación</p>
                  <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {contact.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Socials Connection */}
            <div>
              <p className={`text-sm font-semibold mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Conéctate conmigo
              </p>
              <div className="flex gap-4">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl border transition-all duration-300 flex items-center justify-center ${
                    darkMode 
                      ? 'border-dark-border bg-dark-secondary text-gray-400 hover:text-white hover:border-brand-purple' 
                      : 'border-light-border bg-white text-gray-600 hover:text-brand-purple hover:border-brand-purple'
                  }`}
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl border transition-all duration-300 flex items-center justify-center ${
                    darkMode 
                      ? 'border-dark-border bg-dark-secondary text-gray-400 hover:text-white hover:border-brand-purple' 
                      : 'border-light-border bg-white text-gray-600 hover:text-brand-purple hover:border-brand-purple'
                  }`}
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className={`p-8 rounded-2xl border ${
              darkMode ? 'bg-dark-secondary border-dark-border shadow-xl shadow-black/25' : 'bg-white border-light-border shadow-lg shadow-gray-100'
            }`}>
              {isSent ? (
                <div className="text-center py-12 space-y-4">
                  <div className="flex justify-center text-emerald-500">
                    <CheckCircle size={60} className="animate-bounce" />
                  </div>
                  <h4 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ¡Mensaje Enviado!
                  </h4>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Gracias por ponerte en contacto. Te responderé lo antes posible.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="mt-6 px-6 py-2.5 rounded-full bg-brand-purple text-white font-semibold hover:bg-brand-purple-dark transition-all cursor-pointer"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-sm font-semibold">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        Tu Nombre
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border outline-none transition-all ${
                          darkMode 
                            ? 'bg-dark-accent border-dark-border text-white focus:border-brand-purple focus:ring-1 focus:ring-brand-purple' 
                            : 'bg-gray-50 border-light-border text-gray-900 focus:bg-white focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
                        }`}
                        placeholder="Rodrigo Aguilar"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        Tu Correo
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border outline-none transition-all ${
                          darkMode 
                            ? 'bg-dark-accent border-dark-border text-white focus:border-brand-purple focus:ring-1 focus:ring-brand-purple' 
                            : 'bg-gray-50 border-light-border text-gray-900 focus:bg-white focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
                        }`}
                        placeholder="correo@ejemplo.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Mensaje
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border outline-none transition-all resize-none ${
                        darkMode 
                          ? 'bg-dark-accent border-dark-border text-white focus:border-brand-purple focus:ring-1 focus:ring-brand-purple' 
                          : 'bg-gray-50 border-light-border text-gray-900 focus:bg-white focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
                      }`}
                      placeholder="Cuéntame sobre tu proyecto o idea..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-brand-purple hover:bg-brand-purple-dark text-white font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-purple/20 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Enviar Mensaje
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
