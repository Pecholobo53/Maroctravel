'use client';

import { motion } from 'framer-motion';
import { FiTarget, FiDollarSign, FiMap, FiMessageCircle } from 'react-icons/fi';

export default function Features() {
  const features = [
    {
      icon: FiTarget,
      title: 'Sin intermediarios',
      description: 'Viaja directo con locales y descubre Marruecos de forma auténtica',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      icon: FiDollarSign,
      title: 'Precios reales',
      description: 'Conoce los costos locales exactos y planifica tu presupuesto',
      gradient: 'from-accent-gold to-yellow-600',
    },
    {
      icon: FiMap,
      title: 'Rutas probadas',
      description: 'Itinerarios testados por viajeros como tú',
      gradient: 'from-green-500 to-green-600',
    },
    {
      icon: FiMessageCircle,
      title: 'Soporte 24/7',
      description: 'Comunidad activa de viajeros listos para ayudarte',
      gradient: 'from-purple-500 to-purple-600',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            ¿Por qué viajar con{' '}
            <span className="text-gradient-primary">Maroctravel</span>?
          </h2>
          <p className="text-gray-dark text-lg md:text-xl max-w-2xl mx-auto">
            Te damos todas las herramientas para que tu viaje sea perfecto
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <div className="card h-full hover-lift p-6 text-center">
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-dark mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-dark leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

