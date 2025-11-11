'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: '¿Es seguro viajar solo/a por Marruecos?',
      answer: 'Sí, Marruecos es generalmente seguro para viajeros solitarios. Millones de turistas visitan el país cada año sin problemas. Como en cualquier destino, es importante tomar precauciones básicas: no mostrar objetos de valor, estar atento en zocos muy concurridos, y usar el sentido común. Las mujeres que viajan solas deben vestir modestamente y evitar caminar solas de noche en áreas poco transitadas.',
    },
    {
      question: '¿Cuánto dinero necesito por día?',
      answer: 'Depende de tu estilo de viaje: Mochilero/Presupuesto ajustado: 30-50€/día (hostales, comida local, transporte público). Viajero medio: 70-120€/día (hoteles 3★, mezcla de restaurantes, taxis ocasionales). Viajero de confort: 150-250€+/día (hoteles 4-5★, restaurantes selectos, tours privados). Estos precios incluyen alojamiento, comida, transporte y actividades, pero no vuelos internacionales.',
    },
    {
      question: '¿Necesito vacunas o seguro médico?',
      answer: 'No se requieren vacunas obligatorias para entrar a Marruecos desde Europa o América. Sin embargo, se recomiendan: Hepatitis A y B, Tétanos-difteria, y Fiebre tifoidea (si vas a zonas rurales). Es ALTAMENTE recomendable contratar un seguro de viaje que cubra: Asistencia médica (mínimo 50.000€), Repatriación, Cancelación de viaje, y Robo/pérdida de equipaje. El sistema de salud privado en Marruecos es bueno pero costoso sin seguro.',
    },
    {
      question: '¿Cuál es la mejor época para viajar?',
      answer: 'Primavera (marzo-mayo) y otoño (septiembre-noviembre): Temperaturas ideales 20-25°C, menos turistas, precios moderados - LA MEJOR ÉPOCA. Verano (junio-agosto): Muy caluroso en ciudades del interior (40°C+), perfecto para la costa atlántica, temporada alta de precios. Invierno (diciembre-febrero): Frío en el norte y montañas (puede nevar en el Atlas), ideal para el desierto, temporada baja de precios.',
    },
    {
      question: '¿Cómo es el transporte interno?',
      answer: 'Marruecos tiene excelentes opciones de transporte: Trenes (ONCF): Cómodos y puntuales entre ciudades principales (Tánger-Casablanca-Marrakech-Fez). Autobuses: CTM y Supratours son confiables y económicos, conectan todo el país. Grands Taxis: Taxis compartidos entre ciudades, más rápidos que buses pero menos cómodos. Petits Taxis: Taxis urbanos con taxímetro (asegúrate que lo usen). Alquiler de coche: Buena opción para libertad, carreteras en buen estado, tráfico puede ser caótico en ciudades.',
    },
    {
      question: '¿Necesito visa?',
      answer: 'Ciudadanos de España, México, Argentina, Chile, Perú, Colombia y otros países de habla hispana NO necesitan visa para estancias turísticas de hasta 90 días. Solo necesitas: Pasaporte válido (mínimo 6 meses desde la fecha de entrada), Billete de ida y vuelta, y Comprobante de alojamiento (pueden pedirlo en aduana). IMPORTANTE: Verifica los requisitos específicos de tu país antes de viajar.',
    },
    {
      question: '¿Puedo usar tarjeta o necesito efectivo?',
      answer: 'Marruecos es principalmente un país de efectivo: Efectivo: Esencial para zocos, taxis, pequeños restaurantes, propinas. La moneda es el Dirham marroquí (MAD). Tarjetas: Aceptadas en hoteles medianos/grandes, restaurantes turísticos, tiendas modernas. Cajeros (ATM): Abundantes en ciudades, las mejores tasas de cambio. Avisa a tu banco que viajarás a Marruecos. Consejo: Lleva siempre billetes pequeños (20-50 MAD) para facilitar pagos y propinas.',
    },
    {
      question: '¿Cómo es el internet/WiFi?',
      answer: 'La conectividad en Marruecos ha mejorado mucho: WiFi: Disponible en la mayoría de hoteles, riads, cafés y restaurantes en ciudades. La velocidad es aceptable para navegación y redes sociales. Datos móviles: Muy recomendable comprar una SIM local (Maroc Telecom, Orange, Inwi) en el aeropuerto. Costo: 50-100 MAD (5-10€) por 10-20 GB. Cobertura: Excelente en ciudades, limitada en montañas y desierto. Apps útiles: Descarga mapas offline (Maps.me), guías, y apps de traducción antes de llegar.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <FiHelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-gray-dark text-lg md:text-xl">
              Todo lo que necesitas saber antes de viajar a Marruecos
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="card"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between text-left py-4 px-2"
                >
                  <span className="text-lg font-bold text-dark pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <FiChevronDown className="w-6 h-6 text-primary" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 pb-4 px-2 text-gray-dark leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 text-center p-8 bg-gray-light/30 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-dark mb-3">
              ¿Tienes más preguntas?
            </h3>
            <p className="text-gray-dark mb-6">
              Nuestro equipo está aquí para ayudarte a planificar tu viaje perfecto
            </p>
            <a
              href="/contacto"
              className="btn-primary"
            >
              Contáctanos
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

