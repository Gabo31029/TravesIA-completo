import { motion } from 'framer-motion'
import { Shield, Brain, MessageSquare, MapPin, TrendingUp, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-guardian-blue-900 via-guardian-blue-800 to-guardian-blue-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <motion.div
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl"
              >
                <Shield className="w-20 h-20 text-guardian-green-400" strokeWidth={1.5} />
              </motion.div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Travesía
            </h1>
            <p className="text-2xl md:text-3xl text-guardian-blue-200 mb-4 font-light">
              Tu Compañero Inteligente de Seguridad
            </p>
            <p className="text-lg text-guardian-blue-300 max-w-2xl mx-auto mb-12">
              Impulsado por IA para predecir, proteger y comunicar en cada kilómetro de tu viaje
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login" className="btn-primary text-lg">
                Iniciar Sesión
              </Link>
              <Link to="/pasajero/DEMO123" className="btn-secondary text-lg bg-white/10 border-white text-white hover:bg-white/20">
                Demo Sin Cuenta
              </Link>
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center text-sm">
              <Link to="/pasajero/DEMO123" className="text-guardian-blue-200 hover:text-white underline">
                Ver demo normal →
              </Link>
              <Link to="/pasajero/ALERT456" className="text-guardian-orange-300 hover:text-white underline">
                Ver demo con incidencias ⚠️ →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-guardian-blue-900 mb-4">
            La IA que Cuida Cada Detalle
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            No es solo un rastreador. Es un guardián inteligente que aprende, predice y actúa.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Cerebro - Predicción */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="bg-guardian-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-guardian-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-guardian-blue-900 mb-4">
                El Cerebro
              </h3>
              <p className="text-gray-600 mb-4">
                Sistema de predicción dinámica que analiza GPS, tráfico, historial y noticias en tiempo real.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <TrendingUp className="w-5 h-5 mr-2 text-guardian-blue-600 flex-shrink-0 mt-0.5" />
                  <span>ETA inteligente con 95% de precisión</span>
                </li>
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 mr-2 text-guardian-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Integración con Waze y noticias de RPP</span>
                </li>
              </ul>
            </motion.div>

            {/* Voz - Comunicación */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="card hover:shadow-2xl transition-shadow duration-300 border-2 border-guardian-green-400"
            >
              <div className="bg-guardian-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <MessageSquare className="w-8 h-8 text-guardian-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-guardian-green-900 mb-4">
                La Voz
              </h3>
              <p className="text-gray-600 mb-4">
                Comunicación proactiva que traduce datos en tranquilidad para tu familia.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg text-sm italic text-gray-700 border-l-4 border-guardian-green-400">
                "El bus de María está detenido en La Oroya por congestión vehicular (accidente detectado). Movimiento lento pero seguro. Nueva ETA: 9:45 PM."
              </div>
            </motion.div>

            {/* Escudo - Seguridad */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="card hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="bg-guardian-red-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-guardian-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-guardian-red-900 mb-4">
                El Escudo
              </h3>
              <p className="text-gray-600 mb-4">
                Detector de anomalías que aprende rutas normales y alerta desviaciones peligrosas.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <Bell className="w-5 h-5 mr-2 text-guardian-red-600 flex-shrink-0 mt-0.5" />
                  <span>Alerta si el bus se desvía de la ruta</span>
                </li>
                <li className="flex items-start">
                  <Bell className="w-5 h-5 mr-2 text-guardian-red-600 flex-shrink-0 mt-0.5" />
                  <span>Botón de emergencia con escalamiento automático</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-guardian-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-guardian-blue-900 mb-16">
            Cómo Funciona
          </h2>

          <div className="max-w-4xl mx-auto space-y-12">
            {[
              {
                step: '01',
                title: 'Activas tu viaje',
                description: 'Ingresa el código de tu boleto. La IA empieza a monitorear.',
                color: 'guardian-blue'
              },
              {
                step: '02',
                title: 'Tus familiares reciben confirmación',
                description: '"El viaje de Jonathan ha comenzado. Soy Travesía, su guardián inteligente. Les notificaré su llegada."',
                color: 'guardian-green'
              },
              {
                step: '03',
                title: 'La IA trabaja en segundo plano',
                description: 'Analiza GPS, tráfico, noticias, historial. Recalcula ETAs constantemente.',
                color: 'guardian-blue'
              },
              {
                step: '04',
                title: 'Comunicación proactiva',
                description: 'Si hay cambios, demoras o anomalías, la familia recibe mensajes contextualizados.',
                color: 'guardian-green'
              },
              {
                step: '05',
                title: 'Llegada confirmada',
                description: '"Jonathan ha llegado a su destino. Viaje completado con éxito."',
                color: 'guardian-green'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className={`bg-${item.color}-600 text-white text-2xl font-bold w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0`}>
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-guardian-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Transforma la Incertidumbre en Tranquilidad
          </h2>
          <p className="text-xl text-guardian-blue-200 mb-12 max-w-2xl mx-auto">
            Para empresas de transporte que quieren ofrecer seguridad real, no solo un GPS.
          </p>
          <Link to="/admin" className="btn-primary text-lg bg-guardian-green-600 hover:bg-guardian-green-700">
            Conoce Más para Empresas
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-guardian-blue-950 text-guardian-blue-300 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 Travesía. Impulsado por IA para tu seguridad.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
