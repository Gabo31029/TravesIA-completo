import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Calendar, Shield, Bus, Search,
  Plus, Share2, Users, LogOut, ArrowLeft, CheckCircle, X, Trash2,
  UserPlus, Eye, Bell
} from 'lucide-react'
import { useState } from 'react'
import { 
  getSession, clearSession, getCurrentTrip, getPastTrips, 
  getFutureTrips, generateShareLink,
  addContact, removeContact, getAllTrips, boardTrip, followTrip,
  isUserOnBoard, isUserFollowing, getFollowedTrips
} from '../utils/mockAuth'

const UserTripsPage = () => {
  const navigate = useNavigate()
  const currentUser = getSession()
  const [searchCode, setSearchCode] = useState('')
  const [showAddContact, setShowAddContact] = useState(false)
  const [activeTab, setActiveTab] = useState<'current' | 'past' | 'future' | 'following'>('current')
  const [newContact, setNewContact] = useState({
    name: '',
    phone: '',
    relation: '',
    email: ''
  })
  
  // Filtros avanzados
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  const [filters, setFilters] = useState({
    route: '',
    company: '',
    dateFrom: '',
    dateTo: ''
  })

  if (!currentUser) {
    navigate('/login')
    return null
  }

  // Obtener todas las empresas y rutas únicas para los filtros
  const allTrips = getAllTrips()
  const companies = Array.from(new Set(allTrips.map(t => t.busCompany))).sort()
  const routes = Array.from(new Set(allTrips.map(t => t.route))).sort()

  // Filtrar viajes basados en búsqueda y filtros avanzados
  const filteredTrips =
    searchCode.trim().length > 0 ||
    filters.route ||
    filters.company ||
    filters.dateFrom ||
    filters.dateTo
      ? allTrips.filter(trip => {
          const matchesSearch =
            searchCode.trim().length === 0 ||
            trip.code.toLowerCase().includes(searchCode.toLowerCase()) ||
            trip.busCompany.toLowerCase().includes(searchCode.toLowerCase())

          const matchesRoute = !filters.route || trip.route === filters.route
          const matchesCompany = !filters.company || trip.busCompany === filters.company

          let matchesDate = true
          if (filters.dateFrom) {
            matchesDate = matchesDate && trip.departureDate >= filters.dateFrom
          }
          if (filters.dateTo) {
            matchesDate = matchesDate && trip.departureDate <= filters.dateTo
          }

          return matchesSearch && matchesRoute && matchesCompany && matchesDate
        })
      : []

  const handleLogout = () => {
    clearSession()
    navigate('/login')
  }

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone || !newContact.relation) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    const contact = {
      id: `C${Date.now()}`,
      ...newContact
    }

    addContact(currentUser.id, contact)
    setNewContact({ name: '', phone: '', relation: '', email: '' })
    setShowAddContact(false)
    // Mantengo tu lógica original de recarga:
    window.location.reload()
  }

  const handleRemoveContact = (contactId: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar este contacto?')) {
      removeContact(currentUser.id, contactId)
      window.location.reload()
    }
  }

  const currentTrip = getCurrentTrip(currentUser.id)
  const pastTrips = getPastTrips(currentUser.id)
  const futureTrips = getFutureTrips()
  const followedTrips = getFollowedTrips(currentUser.id)

  const copyShareLink = (tripCode: string) => {
    const link = generateShareLink(tripCode, currentUser.id)
    navigator.clipboard.writeText(link)
    alert('Link copiado al portapapeles!')
  }

  const TripsList = ({ trips, emptyMessage }: { trips: any[], emptyMessage: string }) => {
    if (trips.length === 0) {
      return (
        <div className="card bg-white/95 backdrop-blur-sm border border-gray-100/80 shadow-xl p-10 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Nada por aquí todavía</h3>
          <p className="text-gray-500">{emptyMessage}</p>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        {trips.map(trip => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6 bg-white/95 backdrop-blur-sm border border-gray-100/80 rounded-2xl shadow-md hover:shadow-xl transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <code className="text-xs md:text-sm bg-guardian-blue-50 text-guardian-blue-600 px-2 py-1 rounded">
                    {trip.code}
                  </code>
                  <span
                    className={`badge text-xs px-2 py-1 rounded ${
                      trip.status === 'en-ruta' || trip.status === 'alerta'
                        ? 'bg-guardian-green-100 text-guardian-green-700'
                        : trip.status === 'programado'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {trip.status === 'en-ruta'
                      ? 'En Ruta'
                      : trip.status === 'alerta'
                      ? 'Alerta'
                      : trip.status === 'programado'
                      ? 'Programado'
                      : 'Completado'}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{trip.route}</h3>
                <p className="text-sm text-gray-600">
                  {trip.busCompany} - {trip.busNumber}
                </p>
              </div>

              <button
                onClick={() => copyShareLink(trip.code)}
                className="btn-secondary flex items-center justify-center gap-2 text-sm whitespace-nowrap"
              >
                <Share2 className="w-4 h-4" />
                Compartir
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Fecha</p>
                <p className="font-semibold">{trip.departureDate}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Hora Salida</p>
                <p className="font-semibold">{trip.departure}</p>
              </div>
              {trip.status === 'programado' ? (
                <div>
                  <p className="text-gray-500 mb-1">ETA Esperado</p>
                  <p className="font-semibold">{trip.originalETA}</p>
                </div>
              ) : (
                <div>
                  <p className="text-gray-500 mb-1">ETA Predicho</p>
                  <p className="font-semibold">{trip.aiPredictedETA}</p>
                </div>
              )}
              {trip.status !== 'programado' && trip.status !== 'completado' && (
                <div>
                  <p className="text-gray-500 mb-1">Ubicación</p>
                  <p className="font-semibold truncate">{trip.currentLocation}</p>
                </div>
              )}
            </div>

            {trip.status === 'en-ruta' || trip.status === 'alerta' ? (
              <Link to={`/pasajero/${trip.code}`}>
                <button className="btn-primary w-full mt-4">
                  Ver Detalles del Viaje
                </button>
              </Link>
            ) : trip.status === 'completado' ? (
              <div className="mt-4 flex items-center gap-2 text-guardian-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-semibold">
                  Viaje completado el {trip.arrivalDate}
                </span>
              </div>
            ) : null}
          </motion.div>
        ))}
      </div>
    )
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
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigate('/')}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  <Shield className="w-8 h-8 text-guardian-blue-600" />
                  <div>
                    <h1 className="text-xl font-bold text-guardian-blue-900">Travesía</h1>
                    <p className="text-xs text-gray-500">
                      Bienvenido, {currentUser.name}
                    </p>
                  </div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Cerrar sesión"
              >
                <LogOut className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          {/* Search Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card mb-6 bg-white/95 backdrop-blur-sm border border-gray-100/80 rounded-2xl shadow-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Search className="w-6 h-6 text-guardian-blue-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-900">Buscar Viajes</h2>
                <p className="text-xs text-gray-500">
                  Ingresa un código o filtra por ruta, empresa y fecha.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Búsqueda principal */}
              <div>
                <input
                  type="text"
                  value={searchCode}
                  onChange={e => setSearchCode(e.target.value.toUpperCase())}
                  placeholder="Buscar por código o empresa (ej: DEMO, Cruz del Sur)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent text-sm md:text-base"
                />
              </div>

              {/* Botón para mostrar filtros avanzados */}
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="text-guardian-blue-600 hover:text-guardian-blue-700 font-semibold text-sm flex items-center gap-2"
              >
                {showAdvancedFilters ? '▼' : '►'} Filtros Avanzados
              </button>

              {/* Filtros avanzados */}
              {showAdvancedFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200"
                >
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Ruta
                    </label>
                    <select
                      value={filters.route}
                      onChange={e => setFilters({ ...filters, route: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent text-sm"
                    >
                      <option value="">Todas las rutas</option>
                      {routes.map(route => (
                        <option key={route} value={route}>
                          {route}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Empresa
                    </label>
                    <select
                      value={filters.company}
                      onChange={e => setFilters({ ...filters, company: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent text-sm"
                    >
                      <option value="">Todas las empresas</option>
                      {companies.map(company => (
                        <option key={company} value={company}>
                          {company}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Fecha Desde
                    </label>
                    <input
                      type="date"
                      value={filters.dateFrom}
                      onChange={e =>
                        setFilters({ ...filters, dateFrom: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Fecha Hasta
                    </label>
                    <input
                      type="date"
                      value={filters.dateTo}
                      onChange={e =>
                        setFilters({ ...filters, dateTo: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                </motion.div>
              )}

              {(searchCode ||
                filters.route ||
                filters.company ||
                filters.dateFrom ||
                filters.dateTo) && (
                <button
                  onClick={() => {
                    setSearchCode('')
                    setFilters({ route: '', company: '', dateFrom: '', dateTo: '' })
                  }}
                  className="text-guardian-red-600 hover:text-guardian-red-700 font-semibold text-sm"
                >
                  Limpiar filtros
                </button>
              )}
            </div>

            {/* Resultados filtrados */}
            {filteredTrips.length > 0 && (
              <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
                {filteredTrips.map(trip => {
                  const onBoard = currentUser
                    ? isUserOnBoard(trip.code, currentUser.id)
                    : false
                  const following = currentUser
                    ? isUserFollowing(trip.code, currentUser.id)
                    : false

                  return (
                    <motion.div
                      key={trip.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <code className="text-xs md:text-sm bg-guardian-blue-50 text-guardian-blue-600 px-2 py-1 rounded">
                              {trip.code}
                            </code>
                            {onBoard && (
                              <span className="text-[11px] bg-guardian-green-100 text-guardian-green-700 px-2 py-1 rounded font-semibold">
                                A Bordo
                              </span>
                            )}
                            {following && (
                              <span className="text-[11px] bg-guardian-blue-100 text-guardian-blue-700 px-2 py-1 rounded font-semibold">
                                Siguiendo
                              </span>
                            )}
                          </div>
                          <p className="font-bold text-gray-900 text-sm md:text-base">
                            {trip.route}
                          </p>
                          <p className="text-xs md:text-sm text-gray-600">
                            {trip.busCompany} - {trip.busNumber}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Salida: {trip.departure} | {trip.departureDate}
                          </p>
                        </div>

                        <div className="flex flex-col gap-2 w-full md:w-auto">
                          {!onBoard && !following && trip.status !== 'completado' && (
                            <button
                              onClick={() => {
                                if (currentUser && boardTrip(trip.code, currentUser.id)) {
                                  navigate(`/pasajero/${trip.code}?mode=passenger`)
                                }
                              }}
                              className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap text-sm"
                            >
                              <UserPlus className="w-4 h-4" />
                              Abordar Viaje
                            </button>
                          )}

                          <button
                            onClick={() => {
                              if (!onBoard && !following && currentUser) {
                                followTrip(trip.code, currentUser.id)
                              }
                              navigate(
                                `/pasajero/${trip.code}?mode=${
                                  onBoard ? 'passenger' : 'follower'
                                }`
                              )
                            }}
                            className={
                              onBoard
                                ? 'btn-primary flex items-center justify-center gap-2 whitespace-nowrap text-sm'
                                : 'btn-secondary flex items-center justify-center gap-2 whitespace-nowrap text-sm'
                            }
                          >
                            <Eye className="w-4 h-4" />
                            {onBoard ? 'Ver Mi Viaje' : 'Ver Detalles'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}

            {/* Si no hay resultados filtrados pero sí hay filtros activos */}
            {filteredTrips.length === 0 &&
              (searchCode ||
                filters.route ||
                filters.company ||
                filters.dateFrom ||
                filters.dateTo) && (
                <div className="mt-4 text-sm text-gray-500">
                  No se encontraron viajes con esos criterios.
                </div>
            )}
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveTab('current')}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-semibold transition-colors ${
                activeTab === 'current'
                  ? 'bg-guardian-blue-600 text-white shadow-md'
                  : 'bg-white/80 text-gray-700 hover:bg-white shadow-sm'
              }`}
            >
              Viaje Actual
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-semibold transition-colors ${
                activeTab === 'past'
                  ? 'bg-guardian-blue-600 text-white shadow-md'
                  : 'bg-white/80 text-gray-700 hover:bg-white shadow-sm'
              }`}
            >
              Viajes Pasados
            </button>
            <button
              onClick={() => setActiveTab('future')}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-semibold transition-colors ${
                activeTab === 'future'
                  ? 'bg-guardian-blue-600 text-white shadow-md'
                  : 'bg-white/80 text-gray-700 hover:bg-white shadow-sm'
              }`}
            >
              Viajes Futuros
            </button>
            <button
              onClick={() => setActiveTab('following')}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-semibold transition-colors flex items-center gap-2 ${
                activeTab === 'following'
                  ? 'bg-guardian-blue-600 text-white shadow-md'
                  : 'bg-white/80 text-gray-700 hover:bg-white shadow-sm'
              }`}
            >
              <Bell className="w-4 h-4" />
              Viajes que Sigo
            </button>
          </div>

          {/* Content por tab */}
          {activeTab === 'current' && (
            currentTrip ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <TripsList trips={[currentTrip]} emptyMessage="No tienes viajes actuales" />
              </motion.div>
            ) : (
              <div className="card p-12 bg-white/95 backdrop-blur-sm border border-gray-100/80 rounded-2xl shadow-xl text-center">
                <Bus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  No hay viajes activos
                </h3>
                <p className="text-gray-500 text-sm md:text-base">
                  No tienes viajes en curso en este momento. Puedes buscar un viaje por código o
                  empresa arriba.
                </p>
              </div>
            )
          )}

          {activeTab === 'past' && (
            <TripsList
              trips={pastTrips}
              emptyMessage="No tienes viajes pasados registrados"
            />
          )}

          {activeTab === 'future' && (
            <TripsList
              trips={futureTrips}
              emptyMessage="No tienes viajes programados"
            />
          )}

          {activeTab === 'following' && (
            <TripsList
              trips={followedTrips}
              emptyMessage="No estás siguiendo ningún viaje en este momento"
            />
          )}

          {/* Contacts Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card mt-6 bg-white/95 backdrop-blur-sm border border-gray-100/80 rounded-2xl shadow-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-guardian-blue-600" />
                <h2 className="text-xl font-bold text-gray-900">Mis Contactos</h2>
              </div>
              <button
                onClick={() => setShowAddContact(true)}
                className="btn-secondary flex items-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" />
                Añadir Contacto
              </button>
            </div>

            {currentUser.contacts && currentUser.contacts.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {currentUser.contacts.map(contact => (
                  <div
                    key={contact.id}
                    className="p-4 bg-gray-50 rounded-lg relative border border-gray-100"
                  >
                    <button
                      onClick={() => handleRemoveContact(contact.id)}
                      className="absolute top-2 right-2 p-1 hover:bg-red-100 rounded-lg transition-colors"
                      title="Eliminar contacto"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                    <p className="font-semibold text-gray-900">{contact.name}</p>
                    <p className="text-sm text-gray-600">{contact.relation}</p>
                    <p className="text-sm text-gray-500">{contact.phone}</p>
                    {contact.email && (
                      <p className="text-sm text-gray-500">{contact.email}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p>Aún no tienes contactos agregados.</p>
                <p className="text-xs mt-1">
                  Añade contactos para que Travesía pueda notificar a tu familia automáticamente.
                </p>
              </div>
            )}
          </motion.div>

          {/* Add Contact Modal */}
          {showAddContact && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Añadir Contacto</h3>
                  <button
                    onClick={() => {
                      setShowAddContact(false)
                      setNewContact({ name: '', phone: '', relation: '', email: '' })
                    }}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      value={newContact.name}
                      onChange={e =>
                        setNewContact({ ...newContact, name: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent"
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Relación *
                    </label>
                    <input
                      type="text"
                      value={newContact.relation}
                      onChange={e =>
                        setNewContact({ ...newContact, relation: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent"
                      placeholder="Padre, Madre, Amigo, etc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      value={newContact.phone}
                      onChange={e =>
                        setNewContact({ ...newContact, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent"
                      placeholder="+51 999 888 777"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email (opcional)
                    </label>
                    <input
                      type="email"
                      value={newContact.email}
                      onChange={e =>
                        setNewContact({ ...newContact, email: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-guardian-blue-500 focus:border-transparent"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      setShowAddContact(false)
                      setNewContact({ name: '', phone: '', relation: '', email: '' })
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleAddContact}
                    className="btn-primary flex-1"
                  >
                    Añadir Contacto
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserTripsPage
