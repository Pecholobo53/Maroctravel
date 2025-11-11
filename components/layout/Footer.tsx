'use client';

import Link from 'next/link';
import { FiMapPin, FiMail, FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    destinos: [
      { name: 'Marrakech', href: '/destinos/marrakech' },
      { name: 'Fez', href: '/destinos/fez' },
      { name: 'Chefchaouen', href: '/destinos/chefchaouen' },
      { name: 'Sahara', href: '/destinos/sahara' },
      { name: 'Casablanca', href: '/destinos/casablanca' },
      { name: 'Essaouira', href: '/destinos/essaouira' },
    ],
    guias: [
      { name: 'Transporte', href: '/guias/transporte' },
      { name: 'Alojamiento', href: '/guias/alojamiento' },
      { name: 'Comida', href: '/guias/comida' },
      { name: 'Cultura', href: '/guias/cultura' },
      { name: 'Compras', href: '/guias/compras' },
    ],
    recursos: [
      { name: 'Blog', href: '/blog' },
      { name: 'Rutas', href: '/rutas' },
      { name: 'Herramientas', href: '/herramientas' },
      { name: 'Calculadora de Presupuesto', href: '/herramientas#calculadora' },
      { name: 'Generador de Itinerarios', href: '/herramientas#itinerarios' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', href: 'https://facebook.com/maroctravel', icon: FiFacebook },
    { name: 'Instagram', href: 'https://instagram.com/maroctravel', icon: FiInstagram },
    { name: 'Twitter', href: 'https://twitter.com/maroctravel', icon: FiTwitter },
    { name: 'YouTube', href: 'https://youtube.com/@maroctravel', icon: FiYoutube },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 text-white p-3 rounded-xl">
                <FiMapPin className="w-7 h-7" />
              </div>
              <span className="text-3xl font-black">Maroctravel</span>
            </Link>
            <p className="text-gray-400 mb-6 text-base leading-relaxed max-w-md">
              Tu guía definitiva para descubrir Marruecos por tu cuenta. Rutas auténticas, consejos locales y experiencias inolvidables.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 hover:bg-blue-600 text-white p-3 rounded-xl transition-all duration-300 hover:scale-110"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Destinos Column */}
          <div>
            <h3 className="font-bold text-xl mb-6 text-white">Destinos</h3>
            <ul className="space-y-3">
              {footerLinks.destinos.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-base block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guías Column */}
          <div>
            <h3 className="font-bold text-xl mb-6 text-white">Guías Prácticas</h3>
            <ul className="space-y-3">
              {footerLinks.guias.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-base block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recursos Column */}
          <div>
            <h3 className="font-bold text-xl mb-6 text-white">Recursos</h3>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-base block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gray-800 rounded-2xl p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Newsletter</h3>
              <p className="text-gray-400 text-base">
                Recibe consejos exclusivos y ofertas especiales cada semana
              </p>
            </div>
            <form className="flex gap-3">
              <div className="relative flex-1">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-900 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600 text-base"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all hover:scale-105 whitespace-nowrap"
              >
                Suscribirse
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Copyright */}
            <p className="text-gray-400 text-base">
              © {currentYear} Maroctravel. Todos los derechos reservados.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-8">
              <Link href="/privacidad" className="text-gray-400 hover:text-white transition-colors text-base">
                Privacidad
              </Link>
              <Link href="/terminos" className="text-gray-400 hover:text-white transition-colors text-base">
                Términos
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors text-base">
                Cookies
              </Link>
              <Link href="/contacto" className="text-gray-400 hover:text-white transition-colors text-base">
                Contacto
              </Link>
            </div>

            {/* Made with love */}
            <p className="text-gray-400 text-base">
              Hecho con ❤️ para viajeros independientes
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
