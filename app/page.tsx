import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import PopularDestinations from '@/components/sections/PopularDestinations';
import RecommendedRoutes from '@/components/sections/RecommendedRoutes';
import BudgetCalculator from '@/components/sections/BudgetCalculator';
import FAQ from '@/components/sections/FAQ';
import Newsletter from '@/components/sections/Newsletter';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <PopularDestinations />
      <RecommendedRoutes />
      <BudgetCalculator />
      <FAQ />
      <Newsletter />
      <Footer />
    </main>
  );
}
