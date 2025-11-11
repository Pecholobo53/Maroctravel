'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiMapPin } from 'react-icons/fi';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Destinos', href: '/destinos' },
    { name: 'Rutas', href: '/rutas' },
    { name: 'Guías', href: '/guias' },
    { name: 'Blog', href: '/blog' },
    { name: 'Herramientas', href: '/herramientas' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-lg'
            : 'bg-gradient-to-b from-black/50 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            
            {/* LOGO */}
            <Link href="/" className="flex items-center gap-3 z-50">
              <div className="bg-blue-600 text-white p-2.5 rounded-lg">
                <FiMapPin className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                  Maroctravel
                </span>
                <span className={`text-xs ${isScrolled ? 'text-blue-600' : 'text-blue-200'}`}>
                  Viaja por libre
                </span>
              </div>
            </Link>

            {/* MENU DESKTOP */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-base font-semibold transition-colors ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-blue-600' 
                      : 'text-white hover:text-blue-300'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* BOTON CTA */}
            <Link
              href="/rutas"
              className="hidden lg:block px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all"
            >
              Planifica tu viaje →
            </Link>

            {/* MENU MOBILE BUTTON */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b">
                  <span className="text-xl font-bold text-gray-900">Menú</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2"
                  >
                    <FiX className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex-1 p-6">
                  <div className="space-y-2">
                    {navItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-4 py-3 rounded-lg text-gray-900 hover:bg-blue-50 font-semibold"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="p-6 border-t">
                  <Link
                    href="/rutas"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full px-6 py-3 bg-blue-600 text-white text-center font-bold rounded-lg"
                  >
                    Planifica tu viaje
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
