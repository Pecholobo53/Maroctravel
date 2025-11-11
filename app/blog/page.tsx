import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Blog de Viajes a Marruecos',
  description: 'Experiencias, consejos y guías actualizadas sobre viajar a Marruecos. Historias reales de viajeros independientes.',
};

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold text-dark mb-6 text-center">
            Blog de Viajes
          </h1>
          <p className="text-xl text-gray-dark text-center max-w-3xl mx-auto">
            Experiencias, consejos y guías para tu viaje a Marruecos
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

