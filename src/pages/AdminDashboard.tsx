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
  const getAllCompanyTrips = currentUser.company ? 
    getTripsByCompany(currentUser.company) : 
    getAllTrips()

  const stats = [
    { label: 'Viajes Activos', value: getAllCompanyTrips.length.toString(), icon: Bus, color: 'blue', change: '+12%' },
    { label: 'Pasajeros Monitoreados', value: getAllCompanyTrips.length.toString(), icon: Users, color: 'green', change: '+8%' },
    { label: 'Predicciones IA Hoy', value: '1,234', icon: Brain, color: 'purple', change: '+23%' },
    { label: 'Precisión IA Promedio', value: '94.3%', icon: TrendingUp, color: 'orange', change: '+2.1%' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-guardian-blue-600" />
              <div>
                <span className="text-xl font-bold text-guardian-blue-900 block">Travesía</span>
                <span className="text-xs text-gray-500">
                  Panel de Administración - {currentUser.company || 'General'}
                </span>
              </div>
            </Link>
            <div className="flex items-center gap-4">
              <p className="text-sm text-gray-600">{currentUser.name}</p>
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
            const colorClasses = {
              blue: 'from-guardian-blue-500 to-guardian-blue-600',
              green: 'from-guardian-green-500 to-guardian-green-600',
              purple: 'from-purple-500 to-purple-600',
              orange: 'from-guardian-orange-500 to-guardian-orange-600'
            }

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="card hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-guardian-green-600">{stat.change}</span>
                </div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Active Trips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card mb-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Viajes de tu Empresa</h2>
            <span className="text-sm text-gray-500">{getAllCompanyTrips.length} viajes</span>
          </div>

          <div className="space-y-4">
            {getAllCompanyTrips.map((trip, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
                className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* Trip Info */}
                  <div className="col-span-12 md:col-span-3">
                    <p className="font-mono text-sm text-gray-500 mb-1">{trip.code}</p>
                    <p className="font-bold text-gray-900">{trip.route}</p>
                    <p className="text-sm text-gray-600">{trip.passengerName}</p>
                  </div>

                  {/* Company */}
                  <div className="col-span-12 md:col-span-2">
                    <p className="text-xs text-gray-500 mb-1">Empresa</p>
                    <p className="font-semibold text-gray-900">{trip.busCompany}</p>
                    <p className="text-xs text-gray-500">{trip.busNumber}</p>
                  </div>

                  {/* Progress */}
                  <div className="col-span-12 md:col-span-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-gray-600">Progreso</span>
                      <span className="text-sm font-semibold text-guardian-blue-600">{trip.progress}%</span>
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
                    <p className="text-xs text-gray-500 mb-1">Ubicación</p>
                    <p className="font-bold text-gray-900 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{trip.currentLocation}</span>
                    </p>
                  </div>

                  {/* AI Score */}
                  <div className="col-span-6 md:col-span-2">
                    <p className="text-xs text-gray-500 mb-1">IA Precisión</p>
                    <p className="font-bold text-guardian-blue-600 flex items-center gap-1">
                      <Brain className="w-4 h-4" />
                      {trip.confidence}%
                    </p>
                  </div>

                  {/* View Details Button */}
                  <div className="col-span-12 md:col-span-1">
                    <button
                      onClick={() => setSelectedTrip(trip)}
                      className="btn-secondary flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      Ver
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            {getAllCompanyTrips.length === 0 && (
              <div className="text-center py-12">
                <Bus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No hay viajes registrados para tu empresa</p>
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
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">Detalles del Viaje</h3>
                <button
                  onClick={() => setSelectedTrip(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Código</p>
                    <p className="font-bold text-gray-900">{selectedTrip.code}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Estado</p>
                    <p className="font-bold text-gray-900">{selectedTrip.status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Ruta</p>
                    <p className="font-bold text-gray-900">{selectedTrip.route}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Pasajero</p>
                    <p className="font-bold text-gray-900">{selectedTrip.passengerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Empresa</p>
                    <p className="font-bold text-gray-900">{selectedTrip.busCompany}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Bus</p>
                    <p className="font-bold text-gray-900">{selectedTrip.busNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Hora Salida</p>
                    <p className="font-bold text-gray-900">{selectedTrip.departure}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">ETA</p>
                    <p className="font-bold text-gray-900">{selectedTrip.aiPredictedETA}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-500 mb-1">Ubicación Actual</p>
                    <p className="font-bold text-gray-900">{selectedTrip.currentLocation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Velocidad</p>
                    <p className="font-bold text-gray-900">{selectedTrip.speed} km/h</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Confianza IA</p>
                    <p className="font-bold text-gray-900">{selectedTrip.confidence}%</p>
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
        <div className="grid md:grid-cols-2 gap-6">
          {/* AI Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="card bg-gradient-to-br from-guardian-blue-600 to-guardian-blue-700 text-white"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white/20 p-3 rounded-xl">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold">Rendimiento IA</h3>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-guardian-blue-100">Precisión ETA</span>
                  <span className="font-bold">94.3%</span>
                </div>
                <div className="bg-white/20 rounded-full h-3">
                  <div className="bg-white rounded-full h-3" style={{ width: '94.3%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-guardian-blue-100">Detección Anomalías</span>
                  <span className="font-bold">98.7%</span>
                </div>
                <div className="bg-white/20 rounded-full h-3">
                  <div className="bg-white rounded-full h-3" style={{ width: '98.7%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-guardian-blue-100">Satisfacción Familias</span>
                  <span className="font-bold">96.1%</span>
                </div>
                <div className="bg-white/20 rounded-full h-3">
                  <div className="bg-white rounded-full h-3" style={{ width: '96.1%' }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="card bg-gradient-to-br from-guardian-green-50 to-white border-2 border-guardian-green-300"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Por qué las Empresas Eligen Travesía
            </h3>

            <ul className="space-y-4">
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
  )
}

export default AdminDashboard
