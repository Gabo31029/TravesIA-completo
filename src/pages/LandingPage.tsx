import { motion } from 'framer-motion'
import { Shield, Brain, MessageSquare, MapPin, TrendingUp, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'

type StepColor = 'guardian-green' | 'guardian-blue'

type StepItem = {
  step: string
  title: string
  description: string
  color: StepColor
}

const stepBgClass = (color: StepColor): string => {
  if (color === 'guardian-green') return 'bg-guardian-green-600'
  if (color === 'guardian-blue') return 'bg-guardian-blue-600'
  return 'bg-guardian-blue-600'
}

const STEPS: StepItem[] = [
  {
    step: '01',
    title: 'Activas tu viaje',
    description:
      'Ingresa el código de tu boleto. La IA empieza a monitorear tu recorrido desde el primer minuto.',
    color: 'guardian-blue',
  },
  {
    step: '02',
    title: 'Tus familiares reciben confirmación',
    description:
      '"El viaje de Jonathan ha comenzado. Soy Travesía, su guardián inteligente. Les notificaré su llegada."',
    color: 'guardian-green',
  },
  {
    step: '03',
    title: 'La IA trabaja en segundo plano',
    description:
      'Analiza GPS, tráfico, noticias y el historial de la ruta. Recalcula ETAs constantemente.',
    color: 'guardian-blue',
  },
  {
    step: '04',
    title: 'Comunicación proactiva',
    description:
      'Si hay cambios, demoras o anomalías, la familia recibe mensajes claros y contextualizados.',
    color: 'guardian-green',
  },
  {
    step: '05',
    title: 'Llegada confirmada',
    description:
      '"Jonathan ha llegado a su destino. Viaje completado con éxito." Todos descansan tranquilos.',
    color: 'guardian-green',
  },
]

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-guardian-blue-900 via-guardian-blue-800 to-guardian-blue-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background grid + blobs */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-72 h-72 bg-guardian-green-500/20 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-72 h-72 bg-guardian-orange-400/20 blur-3xl rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            {/* Icon logo animado */}
            <div className="flex justify-center mb-6">
              <motion.div
                animate={{
                  rotate: [0, 4, 0, -4, 0],
                  scale: [1, 1.03, 1],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-xl"
              >
                <Shield className="w-20 h-20 text-guardian-green-400" strokeWidth={1.5} />
              </motion.div>
            </div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              Travesía
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-guardian-blue-200 mb-4 font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              Tu Compañero Inteligente de Seguridad
            </motion.p>

            <motion.p
              className="text-base md:text-lg text-guardian-blue-300 max-w-xl md:max-w-2xl mx-auto mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              Impulsado por IA para predecir, proteger y comunicar en cada kilómetro de tu viaje.
            </motion.p>

            {/* Botones CTA */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              <Link
                to="/login"
                className="btn-primary text-base md:text-lg px-8 py-3 rounded-full shadow-lg shadow-guardian-green-500/30"
              >
                Iniciar Sesión
              </Link>
              <Link
                to="/pasajero/DEMO123"
                className="btn-secondary text-base md:text-lg px-8 py-3 rounded-full bg-white/10 border border-white/40 text-white hover:bg-white/20 transition"
              >
                Demo Sin Cuenta
              </Link>
            </motion.div>

            {/* Links de demo */}
            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center text-xs sm:text-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Link
                to="/pasajero/DEMO123"
                className="text-guardian-blue-200 hover:text-white underline underline-offset-4"
              >
                Ver demo normal →
              </Link>
              <Link
                to="/pasajero/ALERT456"
                className="text-guardian-orange-300 hover:text-white underline underline-offset-4"
              >
                Ver demo con incidencias ⚠️ →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* AI Features */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-guardian-blue-900 mb-3">
              La IA que Cuida Cada Detalle
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              No es solo un rastreador. Es un guardián inteligente que aprende, predice y actúa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Cerebro - Predicción */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="card h-full flex flex-col bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-guardian-blue-100 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                <Brain className="w-7 h-7 md:w-8 md:h-8 text-guardian-blue-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-guardian-blue-900 mb-3">
                El Cerebro
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-4 flex-1">
                Sistema de predicción dinámica que analiza GPS, tráfico, historial y noticias en tiempo real.
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-gray-700">
                <li className="flex items-start">
                  <TrendingUp className="w-5 h-5 mr-2 text-guardian-blue-600 flex-shrink-0 mt-0.5" />
                  <span>ETA inteligente con hasta 95% de precisión.</span>
                </li>
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 mr-2 text-guardian-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Integración con Waze y noticias de RPP para anticiparse a incidentes.</span>
                </li>
              </ul>
            </motion.div>

            {/* Voz - Comunicación */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="card h-full flex flex-col bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-1 border border-guardian-green-300/80 transition-all duration-300"
            >
              <div className="bg-guardian-green-100 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                <MessageSquare className="w-7 h-7 md:w-8 md:h-8 text-guardian-green-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-guardian-green-900 mb-3">
                La Voz
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-4">
                Comunicación proactiva que traduce datos complejos en tranquilidad para tu familia.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg text-xs md:text-sm italic text-gray-700 border-l-4 border-guardian-green-400">
                "El bus de María está detenido en La Oroya por congestión vehicular (accidente detectado). Movimiento lento
                pero seguro. Nueva ETA: 9:45 PM."
              </div>
            </motion.div>

            {/* Escudo - Seguridad */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="card h-full flex flex-col bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-guardian-red-100 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                <Shield className="w-7 h-7 md:w-8 md:h-8 text-guardian-red-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-guardian-red-900 mb-3">
                El Escudo
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-4 flex-1">
                Detector de anomalías que aprende rutas normales y alerta desviaciones peligrosas en tiempo real.
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-gray-700">
                <li className="flex items-start">
                  <Bell className="w-5 h-5 mr-2 text-guardian-red-600 flex-shrink-0 mt-0.5" />
                  <span>Alertas inmediatas si el bus se desvía de la ruta establecida.</span>
                </li>
                <li className="flex items-start">
                  <Bell className="w-5 h-5 mr-2 text-guardian-red-600 flex-shrink-0 mt-0.5" />
                  <span>Botón de emergencia con escalamiento automático a contactos y central.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-guardian-blue-50">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center text-guardian-blue-900 mb-12 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Cómo Funciona
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-8 md:space-y-10 relative">
            {/* Línea vertical de pasos (solo desktop) */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 border-l border-guardian-blue-200" />

            {STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="flex gap-4 md:gap-6 items-start"
              >
                <div className="relative">
                  <div
                    className={`${stepBgClass(
                      item.color
                    )} text-white text-lg md:text-2xl font-bold w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}
                  >
                    {item.step}
                  </div>
                </div>
                <div className="flex-1 bg-white/70 backdrop-blur-sm rounded-2xl p-4 md:p-5 shadow-sm">
                  <h3 className="text-lg md:text-2xl font-semibold text-gray-900 mb-1 md:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-guardian-blue-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6">
              Transforma la Incertidumbre en Tranquilidad
            </h2>
            <p className="text-base md:text-xl text-guardian-blue-200 mb-8 md:mb-10">
              Para empresas de transporte que quieren ofrecer seguridad real, no solo un GPS.
            </p>
            <Link
              to="/admin"
              className="btn-primary text-base md:text-lg px-10 py-3 rounded-full bg-guardian-green-600 hover:bg-guardian-green-700 shadow-lg shadow-guardian-green-500/30"
            >
              Conoce Más para Empresas
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-guardian-blue-950 text-guardian-blue-300 py-6 md:py-8">
        <div className="container mx-auto px-4 text-center text-xs md:text-sm">
          <p>&copy; 2025 Travesía. Impulsado por IA para tu seguridad.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
