'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiCheckCircle, FiSend } from 'react-icons/fi';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simular envío (aquí integrarías con tu servicio de email marketing)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setIsSubmitted(true);
    setEmail('');

    // Reset después de 5 segundos
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-primary">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <FiMail className="w-10 h-10 text-white" />
            </div>

            {/* Title */}
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Recibe ofertas y consejos exclusivos
            </h2>

            {/* Subtitle */}
            <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Únete a más de <span className="font-bold">5,000 viajeros inteligentes</span> que 
              ya reciben guías, descuentos y tips semanales sobre Marruecos
            </p>

            {/* Newsletter Form */}
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="max-w-xl mx-auto"
                >
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray w-5 h-5" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        required
                        className="w-full pl-12 pr-4 py-4 rounded-lg bg-white text-dark placeholder-gray focus:outline-none focus:ring-4 focus:ring-white/30 text-lg"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="group bg-accent-gold hover:bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2 min-w-[160px]"
                    >
                      {isLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          <span>Enviando...</span>
                        </>
                      ) : (
                        <>
                          <span>Suscribirme</span>
                          <FiSend className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Privacy Note */}
                  <p className="text-white/70 text-sm mt-4">
                    🔒 No spam. Cancela cuando quieras. Ver{' '}
                    <a href="/privacidad" className="underline hover:text-white">
                      política de privacidad
                    </a>
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-xl mx-auto bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-xl p-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  >
                    <FiCheckCircle className="w-16 h-16 text-accent-gold mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    ¡Bienvenido a bordo! ✈️
                  </h3>
                  <p className="text-white/90">
                    Revisa tu email para confirmar tu suscripción y recibir tu guía de bienvenida gratuita.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
              {[
                {
                  icon: '📧',
                  title: 'Tips semanales',
                  description: 'Consejos prácticos de viajeros expertos',
                },
                {
                  icon: '💰',
                  title: 'Ofertas exclusivas',
                  description: 'Descuentos en tours y alojamientos',
                },
                {
                  icon: '🗺️',
                  title: 'Guías gratuitas',
                  description: 'Rutas e itinerarios descargables en PDF',
                },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6"
                >
                  <div className="text-4xl mb-3">{benefit.icon}</div>
                  <h4 className="text-white font-bold text-lg mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-white/80 text-sm">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

