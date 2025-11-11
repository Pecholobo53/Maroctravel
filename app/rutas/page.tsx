import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Rutas e Itinerarios por Marruecos',
  description: 'Las mejores rutas para descubrir Marruecos: Ruta Imperial, Desierto, Gran Tour y más. Itinerarios detallados con precios y consejos.',
};

export default function RutasPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold text-dark mb-6 text-center">
            Rutas por Marruecos
          </h1>
          <p className="text-xl text-gray-dark text-center max-w-3xl mx-auto">
            Itinerarios completos para explorar Marruecos por tu cuenta
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

