import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Guías Prácticas para Viajar a Marruecos',
  description: 'Guías completas sobre transporte, alojamiento, comida, cultura y compras en Marruecos. Todo lo que necesitas saber.',
};

export default function GuiasPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold text-dark mb-6 text-center">
            Guías Prácticas
          </h1>
          <p className="text-xl text-gray-dark text-center max-w-3xl mx-auto">
            Todo lo que necesitas saber para viajar por Marruecos
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

