'use client';

import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Link from 'next/link';
import { FiClock, FiTrendingUp, FiDollarSign, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function RecommendedRoutes() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const constraintsRef = useRef(null);

  const routes = [
    {
      id: 1,
      name: 'Ruta Imperial',
      duration: '7 días',
      difficulty: 'Media',
      price: '€450',
      description: 'Descubre las cuatro ciudades imperiales: Marrakech, Fez, Meknés y Rabat',
      highlights: ['Marrakech', 'Fez', 'Meknés', 'Rabat'],
      image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=1000',
    },
    {
      id: 2,
      name: 'Ruta del Desierto',
      duration: '4 días',
      difficulty: 'Media',
      price: '€320',
      description: 'Aventura épica desde Marrakech al Sahara pasando por kasbahs y oasis',
      highlights: ['Marrakech', 'Aït Benhaddou', 'Desierto', 'Dunas de Erg Chebbi'],
      image: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?q=80&w=1000',
    },
    {
      id: 3,
      name: 'Gran Tour',
      duration: '14 días',
      difficulty: 'Alta',
      price: '€980',
      description: 'La experiencia completa: ciudades, desierto, costa y montañas del Atlas',
      highlights: ['Todo Marruecos', 'Sahara', 'Atlas', 'Costa atlántica'],
      image: 'https://images.unsplash.com/photo-1539017009-e18d5d06c0c6?q=80&w=1000',
    },
    {
      id: 4,
      name: 'Ruta del Norte',
      duration: '10 días',
      difficulty: 'Media',
      price: '€680',
      description: 'Explora el norte mágico: Tánger, Chefchaouen, Fez y las montañas del Rif',
      highlights: ['Tánger', 'Chefchaouen', 'Fez', 'Montañas del Rif'],
      image: 'https://images.unsplash.com/photo-1611093321974-e39e93b8d251?q=80&w=1000',
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Baja':
        return 'bg-green-500';
      case 'Media':
        return 'bg-accent-gold';
      case 'Alta':
        return 'bg-accent-terracotta';
      default:
        return 'bg-gray';
    }
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? routes.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === routes.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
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
            Rutas Recomendadas
          </h2>
          <p className="text-gray-dark text-lg md:text-xl max-w-2xl mx-auto">
            Itinerarios perfectos para descubrir Marruecos
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons - Desktop */}
          <div className="hidden md:block">
            <button
              onClick={handlePrevious}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white hover:bg-primary text-gray-dark hover:text-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
              aria-label="Previous route"
            >
              <FiChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white hover:bg-primary text-gray-dark hover:text-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
              aria-label="Next route"
            >
              <FiChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Routes Carousel */}
          <div className="overflow-hidden" ref={constraintsRef}>
            <motion.div
              className="flex gap-6"
              animate={{
                x: `-${currentIndex * (100 / routes.length)}%`,
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
              }}
            >
              {routes.map((route) => (
                <motion.div
                  key={route.id}
                  className="min-w-full md:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333%-16px)]"
                >
                  <div className="card p-0 overflow-hidden hover-lift h-full">
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transform hover:scale-110 transition-transform duration-500"
                        style={{ backgroundImage: `url('${route.image}')` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      </div>

                      {/* Duration Badge */}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                        <FiClock className="w-4 h-4 text-primary" />
                        <span className="text-sm font-semibold text-dark">
                          {route.duration}
                        </span>
                      </div>

                      {/* Difficulty Badge */}
                      <div className="absolute top-4 right-4">
                        <div className={`${getDifficultyColor(route.difficulty)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                          {route.difficulty}
                        </div>
                      </div>

                      {/* Title on Image */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white">
                          {route.name}
                        </h3>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {/* Description */}
                      <p className="text-gray-dark mb-4 leading-relaxed">
                        {route.description}
                      </p>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {route.highlights.map((highlight, index) => (
                          <span
                            key={index}
                            className="bg-gray-light text-gray-dark px-3 py-1 rounded-full text-xs font-medium"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-light">
                        <div className="flex items-center space-x-2">
                          <FiDollarSign className="w-5 h-5 text-accent-gold" />
                          <span className="text-2xl font-bold text-dark">
                            {route.price}
                          </span>
                          <span className="text-sm text-gray">por persona</span>
                        </div>

                        <Link
                          href={`/rutas/${route.id}`}
                          className="btn-primary text-sm py-2 px-4"
                        >
                          Ver detalles
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {routes.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentIndex === index
                    ? 'bg-primary w-8'
                    : 'bg-gray-light hover:bg-gray'
                }`}
                aria-label={`Go to route ${index + 1}`}
              />
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link
              href="/rutas"
              className="btn-secondary"
            >
              Ver todas las rutas
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

