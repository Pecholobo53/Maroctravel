'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiDollarSign, FiUsers, FiCalendar, FiTrendingUp, FiDownload } from 'react-icons/fi';

type TravelStyle = 'budget' | 'medium' | 'comfort';

export default function BudgetCalculator() {
  const [days, setDays] = useState(7);
  const [travelers, setTravelers] = useState(2);
  const [travelStyle, setTravelStyle] = useState<TravelStyle>('medium');

  const dailyBudgets = {
    budget: { accommodation: 15, food: 10, transport: 8, activities: 7, total: 40 },
    medium: { accommodation: 35, food: 20, transport: 15, activities: 15, total: 85 },
    comfort: { accommodation: 80, food: 40, transport: 30, activities: 30, total: 180 },
  };

  const budget = dailyBudgets[travelStyle];
  const totalPerPerson = budget.total * days;
  const totalTrip = totalPerPerson * travelers;

  const travelStyles = [
    {
      id: 'budget' as TravelStyle,
      name: 'Mochilero',
      description: 'Hostales, comida local, transporte público',
      icon: '🎒',
    },
    {
      id: 'medium' as TravelStyle,
      name: 'Medio',
      description: 'Hoteles 3★, restaurantes mixtos, taxis ocasionales',
      icon: '🏨',
    },
    {
      id: 'comfort' as TravelStyle,
      name: 'Confort',
      description: 'Hoteles 4-5★, restaurantes top, transporte privado',
      icon: '✨',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-white to-accent-gold/5">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Calculadora de Presupuesto
            </h2>
            <p className="text-gray-dark text-lg md:text-xl">
              Estima el costo de tu viaje a Marruecos en segundos
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Calculator Controls */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card"
            >
              <h3 className="text-2xl font-bold text-dark mb-6">
                Personaliza tu viaje
              </h3>

              {/* Days Slider */}
              <div className="mb-8">
                <label className="flex items-center justify-between mb-3">
                  <span className="flex items-center space-x-2 text-gray-dark font-medium">
                    <FiCalendar className="w-5 h-5" />
                    <span>Duración del viaje</span>
                  </span>
                  <span className="text-2xl font-bold text-primary">
                    {days} días
                  </span>
                </label>
                <input
                  type="range"
                  min="3"
                  max="30"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full h-2 bg-gray-light rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-gray mt-1">
                  <span>3 días</span>
                  <span>30 días</span>
                </div>
              </div>

              {/* Travelers Slider */}
              <div className="mb-8">
                <label className="flex items-center justify-between mb-3">
                  <span className="flex items-center space-x-2 text-gray-dark font-medium">
                    <FiUsers className="w-5 h-5" />
                    <span>Número de viajeros</span>
                  </span>
                  <span className="text-2xl font-bold text-primary">
                    {travelers} {travelers === 1 ? 'persona' : 'personas'}
                  </span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="8"
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full h-2 bg-gray-light rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-gray mt-1">
                  <span>1 persona</span>
                  <span>8 personas</span>
                </div>
              </div>

              {/* Travel Style Selection */}
              <div className="mb-6">
                <label className="block text-gray-dark font-medium mb-3">
                  Estilo de viaje
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {travelStyles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setTravelStyle(style.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        travelStyle === style.id
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-light hover:border-gray'
                      }`}
                    >
                      <div className="text-2xl mb-2">{style.icon}</div>
                      <div className="font-bold text-dark mb-1">
                        {style.name}
                      </div>
                      <div className="text-xs text-gray">
                        {style.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Total Cost Card */}
              <div className="card bg-gradient-primary text-white p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">Presupuesto Total</h3>
                  <FiDollarSign className="w-8 h-8" />
                </div>
                <div className="text-5xl md:text-6xl font-bold mb-2">
                  €{totalTrip}
                </div>
                <p className="text-white/80">
                  €{totalPerPerson} por persona × {travelers} viajeros
                </p>
              </div>

              {/* Breakdown */}
              <div className="card">
                <h4 className="font-bold text-lg text-dark mb-4">
                  Desglose por día (por persona)
                </h4>
                <div className="space-y-3">
                  {[
                    { label: 'Alojamiento', value: budget.accommodation, icon: '🏨' },
                    { label: 'Comida', value: budget.food, icon: '🍽️' },
                    { label: 'Transporte', value: budget.transport, icon: '🚗' },
                    { label: 'Actividades', value: budget.activities, icon: '🎯' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-2 border-b border-gray-light last:border-0"
                    >
                      <span className="flex items-center space-x-2 text-gray-dark">
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </span>
                      <span className="font-bold text-dark">€{item.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-3 border-t-2 border-dark mt-2">
                    <span className="font-bold text-dark">Total por día</span>
                    <span className="text-2xl font-bold text-primary">
                      €{budget.total}
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-accent-gold hover:bg-yellow-600 text-white py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center space-x-2">
                <FiDownload className="w-5 h-5" />
                <span>Descargar guía detallada (PDF)</span>
              </button>

              {/* Info Note */}
              <p className="text-sm text-gray text-center">
                💡 Estos son precios estimados. El costo real puede variar según la temporada y tus elecciones.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

