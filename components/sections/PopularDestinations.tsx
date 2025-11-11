'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function PopularDestinations() {
  const destinations = [
    {
      name: 'Marrakech',
      subtitle: 'La ciudad roja',
      description: 'Medina vibrante, zocos bulliciosos y el icónico Jemaa el-Fna',
      image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=1000',
      slug: 'marrakech',
    },
    {
      name: 'Fez',
      subtitle: 'El alma de Marruecos',
      description: 'La medina medieval mejor preservada del mundo árabe',
      image: 'https://images.unsplash.com/photo-1611093321974-e39e93b8d251?q=80&w=1000',
      slug: 'fez',
    },
    {
      name: 'Chefchaouen',
      subtitle: 'La perla azul',
      description: 'Calles azules mágicas en las montañas del Rif',
      image: 'https://images.unsplash.com/photo-1539017009-e18d5d06c0c6?q=80&w=1000',
      slug: 'chefchaouen',
    },
    {
      name: 'Sahara',
      subtitle: 'Aventura en el desierto',
      description: 'Dunas doradas, campamentos bereberes y cielos estrellados',
      image: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?q=80&w=1000',
      slug: 'sahara',
    },
    {
      name: 'Casablanca',
      subtitle: 'Modernidad y tradición',
      description: 'Arquitectura art déco y la majestuosa mezquita Hassan II',
      image: 'https://images.unsplash.com/photo-1625596545877-e09a3f3f5b98?q=80&w=1000',
      slug: 'casablanca',
    },
    {
      name: 'Essaouira',
      subtitle: 'Brisa del Atlántico',
      description: 'Puerto pesquero bohemio con murallas y playas vírgenes',
      image: 'https://images.unsplash.com/photo-1589386417686-0d34b5903d23?q=80&w=1000',
      slug: 'essaouira',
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
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-20 bg-gray-light/30">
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
            Destinos Populares
          </h2>
          <p className="text-gray-dark text-lg md:text-xl max-w-2xl mx-auto">
            Explora las ciudades más fascinantes de Marruecos
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {destinations.map((destination) => (
            <motion.div
              key={destination.slug}
              variants={itemVariants}
              className="group"
            >
              <Link href={`/destinos/${destination.slug}`}>
                <div className="card p-0 overflow-hidden hover-lift h-full">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                      style={{ backgroundImage: `url('${destination.image}')` }}
                    >
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    </div>

                    {/* Badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary">
                      Popular
                    </div>

                    {/* Title on Image */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {destination.name}
                      </h3>
                      <p className="text-white/90 text-sm font-medium">
                        {destination.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-gray-dark mb-4 leading-relaxed">
                      {destination.description}
                    </p>

                    {/* CTA */}
                    <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                      <span>Explorar {destination.name}</span>
                      <FiArrowRight className="ml-2 w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link
            href="/destinos"
            className="inline-flex items-center space-x-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105"
          >
            <span>Ver todos los destinos</span>
            <FiArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

