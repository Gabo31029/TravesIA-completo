import { motion } from 'framer-motion'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  MapPin, Clock, Shield, AlertTriangle, CheckCircle, 
  TrendingUp, Radio, Brain, Navigation, Users, LogOut, 
  Share2, UserPlus, X, ArrowLeft, Bell, UserMinus
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { 
  getSession, clearSession, getTripByCode, generateShareLink,
  addContactToTripNotifications, removeContactFromTripNotifications,
  followTrip, unfollowTrip, unboardTrip
} from '../utils/mockAuth'

const PassengerDashboard = () => {
  const { tripCode } = useParams()
  const navigate = useNavigate()
  const currentUser = getSession()
  const [showContactsModal, setShowContactsModal] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0) // Para forzar re-render
  
  // Get trip data from mock database
  const tripData = tripCode ? getTripByCode(tripCode) : null
  
  // Determinar el estado REAL del usuario (ignorar parámetro URL)
  const isPassenger = currentUser && tripData
    ? tripData.passengersOnBoard.some(p => p.userId === currentUser.id)
    : false
  const isFollowing = currentUser && tripData
    ? tripData.followers.some(f => f.userId === currentUser.id)
    : false
  
  // viewMode se determina por el estado REAL en la base de datos
  const viewMode: 'passenger' | 'follower' | 'visitor' =
    isPassenger ? 'passenger' : (isFollowing ? 'follower' : 'visitor')

  useEffect(() => {
    const timer = setInterval(() => new Date(), 1000)
    return () => clearInterval(timer)
  }, [])

  const handleLogout = () => {
    clearSession()
    navigate('/login')
  }

  const handleShare = () => {
    if (!tripCode || !currentUser) return
    
    const link = generateShareLink(tripCode, currentUser.id)
    navigator.clipboard.writeText(link)
    alert('¡Link copiado al portapapeles! Compártelo con tus contactos.')
  }
  
  const handleFollowTrip = () => {
    if (!tripCode || !currentUser) return
    
    const success = followTrip(tripCode, currentUser.id)
    if (success) {
      setRefreshKey(prev => prev + 1) // Forzar re-render
    }
  }
  
  const handleUnfollowTrip = () => {
    if (!tripCode || !currentUser) return
    
    if (confirm('¿Estás seguro de que deseas dejar de seguir este viaje?')) {
      const success = unfollowTrip(tripCode, currentUser.id)
      if (success) {
        navigate('/mis-viajes')
      }
    }
  }
  
  const handleUnboardTrip = () => {
    if (!tripCode || !currentUser) return
    
    if (confirm('¿Estás seguro de que deseas desabordar este viaje? Perderás acceso a la gestión de contactos.')) {
      const success = unboardTrip(tripCode, currentUser.id)
      if (success) {
        navigate('/mis-viajes')
      }
    }
  }

  const handleToggleContact = (contactId: string) => {
    if (!tripData || !currentUser) return

    const passenger = tripData.passengersOnBoard.find(p => p.userId === currentUser.id)
    if (!passenger) return
    
    const isCurrentlyNotified = passenger.notifiedContacts.some(c => c.contactId === contactId)
    
    if (isCurrentlyNotified) {
      // Remover de notificaciones
      removeContactFromTripNotifications(tripCode!, contactId, currentUser.id)
    } else {
      // Agregar a notificaciones
      addContactToTripNotifications(tripCode!, contactId, currentUser.id)
    }

    // Forzar actualización sin recargar página
    setRefreshKey(prev => prev + 1)
  }

  // Inicializar contactos notificados (sin necesidad de estado)
  useEffect(() => {
    // Este effect sirve para recargar cuando cambia refreshKey
  }, [showContactsModal, tripCode, refreshKey])
  
  if (!tripData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-guardian-blue-950 via-guardian-blue-900 to-guardian-blue-950 flex items-center justify-center px-4">
        <div className="bg-white/95 rounded-2xl shadow-2xl px-8 py-10 max-w-md w-full text-center border border-gray-100">
          <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Viaje no encontrado</h2>
          <p className="text-gray-600 mb-6">
            El código de viaje no existe o ha sido eliminado.
          </p>
          <Link to="/mis-viajes">
            <button className="btn-primary px-6 py-2 rounded-lg">
              Volver a Mis Viajes
            </button>
          </Link>
        </div>
      </div>
    )
  }
  
  const hasIncidents = tripData.hasIncidents
  
  // Obtener contactos notificados del pasajero (si está a bordo)
  const passenger = currentUser
    ? tripData.passengersOnBoard.find(p => p.userId === currentUser.id)
    : null
  const notifiedContacts = passenger ? passenger.notifiedContacts : []

  const normalInsights = [
    {
      type: 'traffic',
      severity: 'medium',
      icon: TrendingUp,
      title: 'Tráfico Moderado Detectado',
      description: 'Congestión en La Oroya por evento local. +15 min añadidos al ETA.',
      timestamp: '19:23',
      color: 'orange'
    },
    {
      type: 'safety',
      severity: 'low',
      icon: CheckCircle,
      title: 'Ruta Normal',
      description: 'El bus sigue la ruta habitual. Sin anomalías detectadas.',
      timestamp: '19:15',
      color: 'green'
    },
    {
      type: 'prediction',
      severity: 'info',
      icon: Brain,
      title: 'Predicción Actualizada',
      description: 'IA ha recalculado ETA usando datos de Waze y tráfico histórico de viernes.',
      timestamp: '19:10',
      color: 'blue'
    }
  ]

  const incidentInsights = [
    {
      type: 'emergency',
      severity: 'high',
      icon: AlertTriangle,
      title: 'ALERTA: Bloqueo de Carretera Detectado',
      description: 'Travesía detectó a través de RPP Noticias y Twitter un bloqueo de carretera en el Km 178. Manifestantes están protestando. Tu bus está detenido de forma segura.',
      timestamp: 'Hace 5 min',
      color: 'red'
    },
    {
      type: 'news',
      severity: 'high',
      icon: Radio,
      title: 'Noticia Confirmada: RPP',
      description: '"Bloqueo en Carretera Central altura Km 178 por protesta de comuneros. PNP en camino. Tránsito interrumpido en ambos sentidos." - Fuente: RPP Noticias',
      timestamp: 'Hace 7 min',
      color: 'orange'
    },
    {
      type: 'prediction',
      severity: 'medium',
      icon: Brain,
      title: 'IA Recalculando Escenarios',
      description: 'Analizando: 1) Tiempo de desbloqueo histórico (promedio 2.5 horas), 2) Rutas alternativas disponibles, 3) Comunicación con empresa de buses.',
      timestamp: 'Hace 8 min',
      color: 'blue'
    },
    {
      type: 'family',
      severity: 'info',
      icon: Users,
      title: 'Familia Notificada Automáticamente',
      description: 'Travesía ha enviado un mensaje contextualizado a tus 3 familiares explicando la situación y el nuevo ETA estimado.',
      timestamp: 'Hace 9 min',
      color: 'green'
    },
    {
      type: 'safety',
      severity: 'low',
      icon: Shield,
      title: 'Bus en Posición Segura',
      description: 'El bus está detenido en una zona autorizada junto con otros 15 vehículos. Sin anomalías de seguridad detectadas.',
      timestamp: 'Hace 12 min',
      color: 'green'
    }
  ]

  const aiInsights = hasIncidents ? incidentInsights : normalInsights

  return (
    <div className="min-h-screen bg-gradient-to-br from-guardian-blue-950 via-guardian-blue-900 to-guardian-blue-950 text-gray-900 relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      <div className="pointer-events-none absolute -top-32 -left-32 w-72 h-72 bg-guardian-green-500/20 blur-3xl rounded-full" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-72 h-72 bg-guardian-orange-400/20 blur-3xl rounded-full" />

      <div className="relative z-10">
        {/* Header */}
        <header className="bg-white/90 backdrop-blur border-b border-white/40 shadow-sm">
          <div className="container mx-auto px-4 py-4 max-w-6xl">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    // 💡 Comportamiento consistente:
                    // - visitor -> home
                    // - passenger/follower -> mis-viajes
                    if (viewMode === 'visitor') {
                      navigate('/')
                    } else {
                      navigate('/mis-viajes')
                    }
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Volver"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <Link to="/" className="flex items-center gap-2">
                  <Shield className="w-8 h-8 text-guardian-blue-600" />
                  <span className="text-xl font-bold text-guardian-blue-900">Travesía</span>
                </Link>
              </div>
              <div className="text-center">
                <p className="text-xs md:text-sm text-gray-500">Código de Viaje</p>
                <div className="flex items-center gap-2 justify-center">
                  <p className="font-mono font-bold text-guardian-blue-600 text-sm md:text-base">
                    {tripCode}
                  </p>
                  {viewMode === 'passenger' && (
                    <span className="text-[11px] md:text-xs bg-guardian-green-100 text-guardian-green-700 px-2 py-1 rounded font-semibold">
                      A Bordo
                    </span>
                  )}
                  {viewMode === 'follower' && (
                    <span className="text-[11px] md:text-xs bg-guardian-blue-100 text-guardian-blue-700 px-2 py-1 rounded font-semibold">
                      Siguiendo
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap justify-end">
                {currentUser && (
                  <>
                    {viewMode === 'visitor' && (
                      <button
                        onClick={handleFollowTrip}
                        className="btn-primary flex items-center gap-2 text-xs md:text-sm px-3 py-2"
                        title="Dar seguimiento a este viaje"
                      >
                        <Bell className="w-4 h-4" />
                        Dar Seguimiento
                      </button>
                    )}
                    
                    {viewMode === 'follower' && (
                      <button
                        onClick={handleUnfollowTrip}
                        className="btn-secondary flex items-center gap-2 text-xs md:text-sm text-red-600 hover:bg-red-50 px-3 py-2"
                        title="Dejar de seguir este viaje"
                      >
                        <UserMinus className="w-4 h-4" />
                        Dejar de Seguir
                      </button>
                    )}
                    
                    {viewMode === 'passenger' && (
                      <button
                        onClick={handleUnboardTrip}
                        className="btn-secondary flex items-center gap-2 text-xs md:text-sm text-orange-600 hover:bg-orange-50 px-3 py-2"
                        title="Desabordar este viaje"
                      >
                        <UserMinus className="w-4 h-4" />
                        Desabordar
                      </button>
                    )}
                    
                    <button
                      onClick={handleShare}
                      className="btn-secondary flex items-center gap-2 text-xs md:text-sm px-3 py-2"
                      title="Compartir viaje"
                    >
                      <Share2 className="w-4 h-4" />
                      Compartir
                    </button>
                    <button
                      onClick={handleLogout}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Cerrar sesión"
                    >
                      <LogOut className="w-5 h-5 text-gray-600" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-6 max-w-6xl">
          {/* Status Card */}
          <motion.div
            key={refreshKey}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card mb-6 bg-gradient-to-br from-guardian-blue-600 to-guardian-blue-700 text-white shadow-2xl border border-white/15"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Radio className="w-8 h-8 animate-pulse-slow" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {hasIncidents ? 'Alerta de Viaje' : 'Viaje en Curso'}
                  </h2>
                  <p className="text-guardian-blue-100 text-sm md:text-base">
                    {tripData.route}
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow ${
                  hasIncidents
                    ? 'bg-guardian-orange-500 text-white'
                    : 'bg-guardian-green-500 text-white'
                }`}
              >
                {hasIncidents ? (
                  <>
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    Incidencia
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Activo
                  </>
                )}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div>
                <p className="text-guardian-blue-200 text-xs md:text-sm mb-1">Empresa</p>
                <p className="font-semibold text-sm md:text-base">{tripData.busCompany}</p>
              </div>
              <div>
                <p className="text-guardian-blue-200 text-xs md:text-sm mb-1">Bus</p>
                <p className="font-semibold text-sm md:text-base">{tripData.busNumber}</p>
              </div>
              <div>
                <p className="text-guardian-blue-200 text-xs md:text-sm mb-1">Salida</p>
                <p className="font-semibold text-sm md:text-base">{tripData.departure}</p>
              </div>
              <div>
                <p className="text-guardian-blue-200 text-xs md:text-sm mb-1">Velocidad</p>
                <p className="font-semibold text-sm md:text-base">{tripData.speed} km/h</p>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* AI Prediction Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="card bg-white/95 backdrop-blur-sm border border-gray-100/80 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-guardian-blue-500 to-guardian-blue-600 p-3 rounded-xl">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Predicción IA</h3>
              </div>

              <div className="space-y-4">
                <div
                  className={`p-4 rounded-xl border-2 ${
                    hasIncidents
                      ? 'bg-gradient-to-br from-guardian-orange-50 to-guardian-red-50 border-guardian-orange-300'
                      : 'bg-gradient-to-br from-guardian-blue-50 to-guardian-blue-100 border-guardian-blue-200'
                  }`}
                >
                  <div className="flex items-baseline gap-2 mb-2">
                    <Clock
                      className={`w-5 h-5 ${
                        hasIncidents ? 'text-guardian-orange-600' : 'text-guardian-blue-600'
                      }`}
                    />
                    <span className="text-sm text-gray-600">ETA Inteligente</span>
                  </div>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span
                      className={`text-3xl md:text-4xl font-bold ${
                        hasIncidents ? 'text-guardian-orange-900' : 'text-guardian-blue-900'
                      }`}
                    >
                      {tripData.aiPredictedETA}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      {tripData.originalETA}
                    </span>
                    {hasIncidents && (
                      <span className="text-sm font-semibold text-guardian-red-600">
                        +2h 30min (Bloqueo)
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${tripData.confidence}%` }}
                        className={`h-2 rounded-full ${
                          hasIncidents
                            ? 'bg-gradient-to-r from-guardian-orange-500 to-guardian-red-500'
                            : 'bg-gradient-to-r from-guardian-blue-500 to-guardian-blue-600'
                        }`}
                      />
                    </div>
                    <span
                      className={`text-xs md:text-sm font-semibold ${
                        hasIncidents ? 'text-guardian-orange-600' : 'text-guardian-blue-600'
                      }`}
                    >
                      {tripData.confidence}% confianza
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Factores analizados:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {hasIncidents ? (
                      <>
                        {[
                          'RPP Noticias (ALERTA)',
                          'Twitter/X trends',
                          'GPS detenido 12 min',
                          'Protestas zona',
                        ].map((factor, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <AlertTriangle className="w-4 h-4 text-guardian-orange-600" />
                            <span className="text-gray-700">{factor}</span>
                          </div>
                        ))}
                      </>
                    ) : (
                      <>
                        {[
                          'GPS en tiempo real',
                          'Tráfico Waze',
                          'Historial viernes',
                          'Noticias RPP',
                        ].map((factor, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-guardian-green-600" />
                            <span className="text-gray-700">{factor}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card bg-white/95 backdrop-blur-sm border border-gray-100/80 shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">Ubicación Actual</h3>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <Navigation className="w-4 h-4" />
                  En vivo
                </span>
              </div>

              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-64 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full">
                    <path
                      d="M 0,128 Q 128,64 256,128 T 512,128"
                      stroke="#1E40AF"
                      strokeWidth="3"
                      fill="none"
                    />
                  </svg>
                </div>
                <div className="relative z-10 text-center px-4">
                  {hasIncidents ? (
                    <>
                      <AlertTriangle className="w-16 h-16 text-guardian-red-600 mx-auto mb-3 animate-pulse" />
                      <p className="font-semibold text-gray-900">{tripData.currentLocation}</p>
                      <p className="text-sm text-guardian-red-600 mt-2 font-semibold">
                        ⚠️ Bus detenido - Bloqueo de carretera
                      </p>
                    </>
                  ) : (
                    <>
                      <MapPin className="w-16 h-16 text-guardian-blue-600 mx-auto mb-3 animate-bounce-slow" />
                      <p className="font-semibold text-gray-900">{tripData.currentLocation}</p>
                      <p className="text-sm text-gray-600 mt-2">
                        {tripData.progress}% del viaje completado
                      </p>
                    </>
                  )}
                  <div className="mt-4 bg-white/80 backdrop-blur px-4 py-2 rounded-full inline-block">
                    <p className="text-xs text-gray-600">
                      Integración con Google Maps próximamente
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-xs md:text-sm mb-2">
                  <span className="text-gray-600">Lima</span>
                  <span className="text-gray-600">Huancayo</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${tripData.progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="bg-gradient-to-r from-guardian-blue-500 to-guardian-green-500 h-3 rounded-full relative"
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-4 border-guardian-blue-600 rounded-full shadow-lg" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* AI Insights Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card mt-6 bg-white/95 backdrop-blur-sm border border-gray-100/80 shadow-xl"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Análisis IA en Tiempo Real</h3>
            
            <div className="space-y-4">
              {aiInsights.map((insight, idx) => {
                const Icon = insight.icon
                const colorClasses = {
                  orange: 'bg-guardian-orange-50 text-guardian-orange-800 border-guardian-orange-300',
                  green: 'bg-guardian-green-50 text-guardian-green-800 border-guardian-green-300',
                  blue: 'bg-guardian-blue-50 text-guardian-blue-800 border-guardian-blue-300',
                  red: 'bg-guardian-red-50 text-guardian-red-800 border-guardian-red-300',
                }
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.08 }}
                    className={`p-4 rounded-xl border-l-4 ${colorClasses[insight.color as keyof typeof colorClasses]}`}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1 gap-2">
                          <h4 className="font-semibold text-sm md:text-base">
                            {insight.title}
                          </h4>
                          <span className="text-xs opacity-80">{insight.timestamp}</span>
                        </div>
                        <p className="text-xs md:text-sm opacity-90">
                          {insight.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Family Notifications - Solo para pasajeros */}
          {viewMode === 'passenger' && currentUser && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card mt-6 bg-white/95 backdrop-blur-sm border border-gray-100/80 shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-guardian-blue-600" />
                  <h3 className="text-xl font-bold text-gray-900">Contactos Notificados</h3>
                </div>
                <button
                  onClick={() => setShowContactsModal(true)}
                  className="btn-secondary flex items-center gap-2 text-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  Gestionar Contactos
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-3">
                {notifiedContacts.map((contact, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"
                  >
                    <div>
                      <p className="font-semibold text-gray-900 text-sm md:text-base">
                        {contact.name}
                      </p>
                      <p className="text-xs md:text-sm text-gray-600">
                        {contact.relation}
                      </p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-guardian-green-600" />
                  </div>
                ))}
                {notifiedContacts.length === 0 && (
                  <div className="col-span-2 text-center py-8 text-gray-500">
                    <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p>No hay contactos notificados para este viaje</p>
                    <button
                      onClick={() => setShowContactsModal(true)}
                      className="btn-primary mt-4"
                    >
                      Agregar Contactos
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Modal de Gestión de Contactos */}
          {showContactsModal && currentUser && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Gestionar Contactos del Viaje
                  </h3>
                  <button
                    onClick={() => setShowContactsModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <p className="text-gray-600 mb-6 text-sm md:text-base">
                  Selecciona qué contactos recibirán notificaciones sobre este viaje.
                </p>

                {currentUser.contacts && currentUser.contacts.length > 0 ? (
                  <div className="space-y-3">
                    {currentUser.contacts.map((contact) => {
                      const isNotified = notifiedContacts.some(
                        (c) => c.contactId === contact.id
                      )
                      return (
                        <div
                          key={contact.id}
                          className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                            isNotified
                              ? 'border-guardian-green-500 bg-guardian-green-50'
                              : 'border-gray-200 bg-gray-50 hover:border-guardian-blue-300'
                          }`}
                          onClick={() => handleToggleContact(contact.id)}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                    isNotified ? 'bg-guardian-green-500' : 'bg-gray-300'
                                  }`}
                                >
                                  {isNotified ? (
                                    <CheckCircle className="w-6 h-6 text-white" />
                                  ) : (
                                    <Users className="w-6 h-6 text-white" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900">
                                    {contact.name}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    {contact.relation}
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    {contact.phone}
                                  </p>
                                  {contact.email && (
                                    <p className="text-xs text-gray-400">
                                      {contact.email}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              {isNotified ? (
                                <span className="text-sm font-semibold text-guardian-green-600">
                                  Notificando
                                </span>
                              ) : (
                                <span className="text-sm text-gray-500">
                                  Click para activar
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">
                      No tienes contactos registrados
                    </p>
                    <Link to="/mis-viajes">
                      <button className="btn-primary">
                        Ir a Mis Viajes para agregar contactos
                      </button>
                    </Link>
                  </div>
                )}

                <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setShowContactsModal(false)}
                    className="btn-secondary flex-1"
                  >
                    Cerrar
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {/* Emergency Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-center"
          >
            <button
              className="btn-danger px-12 py-4 text-lg shadow-xl hover:shadow-2xl transition-all rounded-full hover:scale-[1.02]"
            >
              <AlertTriangle className="w-6 h-6 inline mr-2" />
              ¿Emergencia? Presiona Aquí
            </button>
            <p className="text-sm text-gray-200 mt-3">
              La IA notificará a tu familia y autoridades inmediatamente
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default PassengerDashboard
