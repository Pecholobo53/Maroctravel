import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { FiMapPin, FiClock, FiDollarSign } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Destinos en Marruecos',
  description: 'Explora los mejores destinos de Marruecos: Marrakech, Fez, Chefchaouen, Sahara y más. Guías completas con precios, qué ver y consejos locales.',
};

const destinations = [
  {
    name: 'Marrakech',
    subtitle: 'La ciudad roja',
    description: 'Medina vibrante, zocos bulliciosos y el icónico Jemaa el-Fna. El corazón cultural de Marruecos.',
    image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=1000',
    slug: 'marrakech',
    days: '2-3 días',
    budget: '€50-100/día',
    highlights: ['Jemaa el-Fna', 'Zocos', 'Jardín Majorelle', 'Palacios'],
  },
  {
    name: 'Fez',
    subtitle: 'El alma de Marruecos',
    description: 'La medina medieval mejor preservada del mundo árabe. Un viaje al pasado.',
    image: 'https://images.unsplash.com/photo-1611093321974-e39e93b8d251?q=80&w=1000',
    slug: 'fez',
    days: '2-3 días',
    budget: '€40-90/día',
    highlights: ['Medina Fez el-Bali', 'Curtiembres', 'Universidad Al-Qarawiyyin', 'Puertas monumentales'],
  },
  {
    name: 'Chefchaouen',
    subtitle: 'La perla azul',
    description: 'Calles azules mágicas en las montañas del Rif. El destino más fotogénico.',
    image: 'https://images.unsplash.com/photo-1539017009-e18d5d06c0c6?q=80&w=1000',
    slug: 'chefchaouen',
    days: '1-2 días',
    budget: '€35-70/día',
    highlights: ['Calles azules', 'Plaza Uta el-Hammam', 'Kasbah', 'Cascada Akchour'],
  },
  {
    name: 'Sahara',
    subtitle: 'Aventura en el desierto',
    description: 'Dunas doradas, campamentos bereberes y cielos estrellados inolvidables.',
    image: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?q=80&w=1000',
    slug: 'sahara',
    days: '2-3 días',
    budget: '€60-120/día',
    highlights: ['Dunas de Erg Chebbi', 'Campamento berebere', 'Paseo en camello', 'Cielo estrellado'],
  },
  {
    name: 'Casablanca',
    subtitle: 'Modernidad y tradición',
    description: 'Arquitectura art déco y la majestuosa mezquita Hassan II junto al mar.',
    image: 'https://images.unsplash.com/photo-1625596545877-e09a3f3f5b98?q=80&w=1000',
    slug: 'casablanca',
    days: '1-2 días',
    budget: '€50-110/día',
    highlights: ['Mezquita Hassan II', 'Corniche', 'Habous Quarter', 'Art Déco'],
  },
  {
    name: 'Essaouira',
    subtitle: 'Brisa del Atlántico',
    description: 'Puerto pesquero bohemio con murallas y playas vírgenes. Paraíso surfero.',
    image: 'https://images.unsplash.com/photo-1589386417686-0d34b5903d23?q=80&w=1000',
    slug: 'essaouira',
    days: '1-2 días',
    budget: '€40-85/día',
    highlights: ['Medina amurallada', 'Puerto', 'Playas', 'Surf'],
  },
  {
    name: 'Rabat',
    subtitle: 'La capital imperial',
    description: 'Capital moderna con herencia histórica. Elegante y tranquila.',
    image: 'https://images.unsplash.com/photo-1583424254611-81bbb7732adc?q=80&w=1000',
    slug: 'rabat',
    days: '1 día',
    budget: '€45-95/día',
    highlights: ['Torre Hassan', 'Kasbah de los Udayas', 'Mausoleo Mohammed V', 'Medina'],
  },
  {
    name: 'Meknés',
    subtitle: 'La ciudad imperial olvidada',
    description: 'Menos turística pero igualmente fascinante. Ciudad imperial auténtica.',
    image: 'https://images.unsplash.com/photo-1608106186723-e8c0bb4aabdf?q=80&w=1000',
    slug: 'meknes',
    days: '1 día',
    budget: '€35-75/día',
    highlights: ['Bab Mansour', 'Medina', 'Volubilis (cercano)', 'Museo Dar Jamai'],
  },
  {
    name: 'Tánger',
    subtitle: 'Puerta a África',
    description: 'Punto de encuentro entre Europa y África. Historia cosmopolita.',
    image: 'https://images.unsplash.com/photo-1598946707684-ca8e313d1be2?q=80&w=1000',
    slug: 'tanger',
    days: '1-2 días',
    budget: '€40-85/día',
    highlights: ['Medina', 'Kasbah', 'Cuevas de Hércules', 'Cap Spartel'],
  },
];

export default function DestinosPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/10 via-white to-accent-gold/10">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Destinos de Marruecos
            </h1>
            <p className="text-xl text-gray-dark leading-relaxed">
              Explora las ciudades más fascinantes del norte de África.
              Desde las medinas imperiales hasta las dunas del Sahara.
            </p>
          </div>
        </div>
      </section>

      {/* Destinos Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <Link
                key={destination.slug}
                href={`/destinos/${destination.slug}`}
                className="group"
              >
                <div className="card p-0 overflow-hidden hover-lift h-full">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                      style={{ backgroundImage: `url('${destination.image}')` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    </div>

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

                    {/* Info */}
                    <div className="flex items-center gap-4 text-sm text-gray mb-4">
                      <div className="flex items-center space-x-1">
                        <FiClock className="w-4 h-4" />
                        <span>{destination.days}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FiDollarSign className="w-4 h-4" />
                        <span>{destination.budget}</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {destination.highlights.slice(0, 3).map((highlight, index) => (
                        <span
                          key={index}
                          className="bg-gray-light text-gray-dark px-2 py-1 rounded-full text-xs font-medium"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

