import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BudgetCalculator from '@/components/sections/BudgetCalculator';

export const metadata: Metadata = {
  title: 'Herramientas para Planificar tu Viaje a Marruecos',
  description: 'Calculadora de presupuesto, generador de itinerarios, conversor de moneda y checklist de viaje. Todo lo que necesitas para planificar.',
};

export default function HerramientasPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-16 bg-gray-light/30">
        <div className="container-custom">
          <h1 className="text-5xl font-bold text-dark mb-6 text-center">
            Herramientas de Viaje
          </h1>
          <p className="text-xl text-gray-dark text-center max-w-3xl mx-auto mb-12">
            Planifica tu viaje a Marruecos con nuestras herramientas gratuitas
          </p>
        </div>
      </section>

      <BudgetCalculator />

      <Footer />
    </main>
  );
}

