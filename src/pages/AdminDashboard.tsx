import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Shield, Users, Bus, TrendingUp, Brain, 
  CheckCircle, Clock, MapPin, BarChart3, 
  Eye, LogOut
} from 'lucide-react'
import { useState } from 'react'
import { getSession, clearSession, getTripsByCompany, getAllTrips } from '../utils/mockAuth'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const currentUser = getSession()
  const [selectedTrip, setSelectedTrip] = useState<any>(null)

  if (!currentUser || currentUser.role !== 'admin') {
    navigate('/login')
    return null
  }

  const handleLogout = () => {
    clearSession()
    navigate('/login')
  }

  // Obtener viajes según la empresa del admin
  const getAllCompanyTrips = currentUser.company
    ? getTripsByCompany(currentUser.company)
    : getAllTrips()

  const stats = [
    { label: 'Viajes Activos', value: getAllCompanyTrips.length.toString(), icon: Bus, color: 'blue', change: '+12%' },
    { label: 'Pasajeros Monitoreados', value: getAllCompanyTrips.length.toString(), icon: Users, color: 'green', change: '+8%' },
    { label: 'Predicciones IA Hoy', value: '1,234', icon: Brain, color: 'purple', change: '+23%' },
    { label: 'Precisión IA Promedio', value: '94.3%', icon: TrendingUp, color: 'orange', change: '+2.1%' }
  ]

  const colorClasses = {
    blue: 'from-guardian-blue-500 to-guardian-blue-600',
    green: 'from-guardian-green-500 to-guardian-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-guardian-orange-500 to-guardian-orange-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-guardian-blue-950 via-guardian-blue-900 to-guardian-blue-950 text-gray-900 relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      <div className="pointer-events-none absolute -top-32 -left-32 w-72 h-72 bg-guardian-green-500/20 blur-3xl rounded-full" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-72 h-72 bg-guardian-orange-400/20 blur-3xl rounded-full" />

      <div className="relative z-10">
        {/* Header */}
        <header className="bg-white/90 backdrop-blur border-b border-white/40 shadow-sm">
          <div className="container mx-auto px-4 py-4 max-w-7xl">
            <div className="flex items-center justify-between gap-4">
              <Link to="/" className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-guardian-blue-600" />
                <div>
                  <span className="text-xl font-bold text-guardian-blue-900 block">
                    Travesía
                  </span>
                  <span className="text-xs text-gray-500">
                    Panel de Administración · {currentUser.company || 'General'}
                  </span>
                </div>
              </Link>
              <div className="flex items-center gap-4">
                <p className="text-sm text-gray-600 hidden sm:block">
                  {currentUser.name}
                </p>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Cerrar sesión"
                >
                  <LogOut className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="card bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/80 p-5 hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${
                        colorClasses[stat.color as keyof typeof colorClasses]
                      } text-white shadow-md`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-semibold text-guardian-green-600">
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-600 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Active Trips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card mb-6 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100/80 p-6"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Viajes de tu Empresa
              </h2>
              <span className="text-sm text-gray-500">
                {getAllCompanyTrips.length} viajes monitoreados
              </span>
            </div>

            <div className="space-y-4">
              {getAllCompanyTrips.map((trip, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.08 }}
                  className="p-4 bg-gray-50/90 rounded-xl hover:bg-gray-100 transition-colors border border-gray-100"
                >
                  <div className="grid grid-cols-12 gap-4 items-center">
                    {/* Trip Info */}
                    <div className="col-span-12 md:col-span-3">
                      <p className="font-mono text-xs md:text-sm text-gray-500 mb-1">
                        {trip.code}
                      </p>
                      <p className="font-bold text-gray-900 text-sm md:text-base">
                        {trip.route}
                      </p>
                      <p className="text-xs md:text-sm text-gray-600">
                        {trip.passengerName}
                      </p>
                    </div>

                    {/* Company */}
                    <div className="col-span-6 md:col-span-2">
                      <p className="text-[11px] text-gray-500 mb-1">Empresa</p>
                      <p className="font-semibold text-gray-900 text-sm">
                        {trip.busCompany}
                      </p>
                      <p className="text-[11px] text-gray-500">{trip.busNumber}</p>
                    </div>

                    {/* Progress */}
                    <div className="col-span-6 md:col-span-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-gray-600">Progreso</span>
                        <span className="text-xs font-semibold text-guardian-blue-600">
                          {trip.progress}%
                        </span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-guardian-blue-500 to-guardian-green-500 h-2 rounded-full"
                          style={{ width: `${trip.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Location */}
                    <div className="col-span-6 md:col-span-2">
                      <p className="text-[11px] text-gray-500 mb-1">Ubicación</p>
                      <p className="font-semibold text-gray-900 flex items-center gap-1 text-xs md:text-sm">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate">{trip.currentLocation}</span>
                      </p>
                    </div>

                    {/* AI Score */}
                    <div className="col-span-6 md:col-span-2">
                      <p className="text-[11px] text-gray-500 mb-1">IA Precisión</p>
                      <p className="font-semibold text-guardian-blue-600 flex items-center gap-1 text-xs md:text-sm">
                        <Brain className="w-4 h-4" />
                        {trip.confidence}%
                      </p>
                    </div>

                    {/* View Details Button */}
                    <div className="col-span-12 md:col-span-1 flex md:justify-end">
                      <button
                        onClick={() => setSelectedTrip(trip)}
                        className="btn-secondary flex items-center justify-center gap-2 text-xs md:text-sm w-full md:w-auto"
                      >
                        <Eye className="w-4 h-4" />
                        Ver
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {getAllCompanyTrips.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <Bus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p>No hay viajes registrados para tu empresa.</p>
                  <p className="text-xs mt-1">
                    Cuando tus buses empiecen a reportar con Travesía, los verás aquí.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Trip Details Modal */}
          {selectedTrip && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100"
              >
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      Detalles del Viaje
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 font-mono">
                      {selectedTrip.code}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedTrip(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Estado</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.status}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Ruta</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.route}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Pasajero</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.passengerName}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Empresa</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.busCompany}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Bus</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.busNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Hora Salida</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.departure}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">ETA IA</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.aiPredictedETA}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Velocidad</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.speed} km/h
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-gray-500 mb-1">
                        Ubicación Actual
                      </p>
                      <p className="font-semibold text-gray-900 flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {selectedTrip.currentLocation}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Confianza IA</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.confidence}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Progreso</p>
                      <p className="font-semibold text-gray-900">
                        {selectedTrip.progress}%
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-2">
                      Visualización rápida de progreso
                    </p>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-guardian-blue-500 to-guardian-green-500 h-2 rounded-full"
                        style={{ width: `${selectedTrip.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-gray-200 flex justify-end">
                  <button
                    onClick={() => setSelectedTrip(null)}
                    className="btn-secondary"
                  >
                    Cerrar
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {/* AI Performance & Value Proposition */}
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            {/* AI Performance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="card bg-gradient-to-br from-guardian-blue-600 to-guardian-blue-700 text-white rounded-2xl shadow-xl p-6 border border-white/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Brain className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold">Rendimiento IA</h3>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-guardian-blue-100">Precisión ETA</span>
                    <span className="font-bold">94.3%</span>
                  </div>
                  <div className="bg-white/20 rounded-full h-3">
                    <div
                      className="bg-white rounded-full h-3"
                      style={{ width: '94.3%' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-guardian-blue-100">
                      Detección Anomalías
                    </span>
                    <span className="font-bold">98.7%</span>
                  </div>
                  <div className="bg-white/20 rounded-full h-3">
                    <div
                      className="bg-white rounded-full h-3"
                      style={{ width: '98.7%' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-guardian-blue-100">
                      Satisfacción Familias
                    </span>
                    <span className="font-bold">96.1%</span>
                  </div>
                  <div className="bg-white/20 rounded-full h-3">
                    <div
                      className="bg-white rounded-full h-3"
                      style={{ width: '96.1%' }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Value Proposition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="card bg-gradient-to-br from-guardian-green-50 to-white rounded-2xl shadow-xl border-2 border-guardian-green-300 p-6"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Por qué las Empresas Eligen Travesía
              </h3>

              <ul className="space-y-4 text-sm">
                {[
                  'Reducción de 87% en llamadas de preocupación de familiares',
                  'Aumento de 34% en preferencia de marca',
                  'Comunicación proactiva sin intervención humana',
                  'ROI positivo en menos de 3 meses'
                ].map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-guardian-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>

              <button className="btn-primary w-full mt-6 bg-guardian-green-600 hover:bg-guardian-green-700">
                Solicitar Demo Empresarial
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
