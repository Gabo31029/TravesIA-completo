// Mock database with test users and trips
// STORAGE KEYS
const STORAGE_KEYS = {
  TRIPS: 'guardian_trips',
  USERS: 'guardian_users',
  CURRENT_USER: 'guardian_current_user'
}

export interface Contact {
  id: string
  name: string
  phone: string
  relation: string
  email?: string
}

export interface ShareLink {
  tripCode: string
  sharedBy: string
  createdAt: string
  isActive: boolean
}

export interface User {
  id: string
  email: string
  password: string
  role: 'passenger' | 'admin'
  name: string
  phone: string
  company?: string // Para admin
  relatedTrips?: string[]
  contacts?: Contact[]
}

export interface Trip {
  id: string
  code: string
  route: string
  busCompany: string
  busNumber: string
  departure: string
  departureDate: string // YYYY-MM-DD
  arrivalDate?: string // YYYY-MM-DD para viajes completados
  originalETA: string
  aiPredictedETA: string
  status: 'en-ruta' | 'alerta' | 'completado' | 'programado'
  currentLocation: string
  progress: number
  speed: number
  confidence: number
  hasIncidents: boolean
  // Usuarios a bordo (pasajeros activos que pueden gestionar contactos)
  passengersOnBoard: Array<{
    userId: string
    userName: string
    boardedAt: string
    notifiedContacts: Array<{
      contactId: string
      name: string
      relation: string
      phone: string
      email?: string
    }>
  }>
  // Usuarios siguiendo el viaje (solo observan, no pueden gestionar contactos)
  followers: Array<{
    userId: string
    userName: string
    followedAt: string
  }>
  sharedBy?: string // Usuario que compartió el viaje
}

export interface AIInsight {
  type: string
  severity: 'low' | 'medium' | 'high' | 'info'
  icon: string
  title: string
  description: string
  timestamp: string
  color: 'orange' | 'green' | 'blue' | 'red'
}

// Mock Users Database
export const MOCK_USERS: User[] = [
  // Pasajeros
  {
    id: 'P001',
    email: 'ana.torres@email.com',
    password: 'ana123',
    role: 'passenger',
    name: 'Ana Torres',
    phone: '+51 998 765 432',
    relatedTrips: ['PAST001', 'ALERT456'],
    contacts: [
      { id: 'C001', name: 'Roberto Torres', phone: '+51 965 432 109', relation: 'Padre', email: 'roberto.torres@email.com' },
      { id: 'C002', name: 'María González', phone: '+51 954 321 098', relation: 'Amiga' }
    ]
  },
  {
    id: 'P002',
    email: 'jonathan.perez@email.com',
    password: 'jonathan123',
    role: 'passenger',
    name: 'Jonathan Pérez',
    phone: '+51 987 654 321',
    relatedTrips: ['FUTURE001', 'DEMO123'],
    contacts: [
      { id: 'C003', name: 'María Pérez', phone: '+51 954 321 098', relation: 'Madre', email: 'maria.perez@email.com' },
      { id: 'C004', name: 'Carlos Pérez', phone: '+51 943 210 987', relation: 'Hermano' }
    ]
  },
  {
    id: 'P003',
    email: 'carlos.mendoza@email.com',
    password: 'carlos123',
    role: 'passenger',
    name: 'Carlos Mendoza',
    phone: '+51 976 543 210',
    relatedTrips: ['TRIP789', 'FUTURE002'],
    contacts: [
      { id: 'C005', name: 'Rosa Mendoza', phone: '+51 910 987 654', relation: 'Esposa' }
    ]
  },
  {
    id: 'P004',
    email: 'usuario@test.com',
    password: '123456',
    role: 'passenger',
    name: 'Usuario Test',
    phone: '+51 900 000 000',
    relatedTrips: [],
    contacts: []
  },

  // Admin
  {
    id: 'A001',
    email: 'admin@cruzdelsur.com',
    password: 'admin123',
    role: 'admin',
    name: 'Admin Cruz del Sur',
    phone: '+51 999 888 777',
    company: 'Cruz del Sur',
    relatedTrips: []
  },
  {
    id: 'A002',
    email: 'admin@molina.com',
    password: 'admin123',
    role: 'admin',
    name: 'Admin Molina',
    phone: '+51 988 777 666',
    company: 'Molina',
    relatedTrips: []
  }
]

// Mock Trips Database
export const MOCK_TRIPS: Record<string, Trip> = {
  // Viaje actual
  'DEMO123': {
    id: 'DEMO123',
    code: 'DEMO123',
    route: 'Lima → Huancayo',
    busCompany: 'Molina',
    busNumber: 'B-4521',
    departure: '15:30',
    departureDate: new Date().toISOString().split('T')[0], // Hoy
    originalETA: '21:30',
    aiPredictedETA: '21:45',
    status: 'en-ruta',
    currentLocation: 'La Oroya, Junín',
    progress: 65,
    speed: 45,
    confidence: 94,
    hasIncidents: false,
    passengersOnBoard: [
      {
        userId: 'P002',
        userName: 'Jonathan Pérez',
        boardedAt: new Date().toISOString(),
        notifiedContacts: [
          {
            contactId: 'C003',
            name: 'María Pérez',
            relation: 'Madre',
            phone: '+51 954 321 098',
            email: 'maria.perez@email.com'
          },
          {
            contactId: 'C004',
            name: 'Carlos Pérez',
            relation: 'Hermano',
            phone: '+51 943 210 987'
          }
        ]
      }
    ],
    followers: []
  },

  // Viaje actual con alerta
  'ALERT456': {
    id: 'ALERT456',
    code: 'ALERT456',
    route: 'Lima → Huaraz',
    busCompany: 'Cruz del Sur',
    busNumber: 'CS-7823',
    departure: '14:00',
    departureDate: new Date().toISOString().split('T')[0], // Hoy
    originalETA: '22:00',
    aiPredictedETA: '00:30',
    status: 'alerta',
    currentLocation: 'Km 178 - Carretera Central (Detenido)',
    progress: 42,
    speed: 0,
    confidence: 88,
    hasIncidents: true,
    passengersOnBoard: [
      {
        userId: 'P001',
        userName: 'Ana Torres',
        boardedAt: new Date().toISOString(),
        notifiedContacts: [
          {
            contactId: 'C001',
            name: 'Roberto Torres',
            relation: 'Padre',
            phone: '+51 965 432 109',
            email: 'roberto.torres@email.com'
          },
          {
            contactId: 'C002',
            name: 'María González',
            relation: 'Amiga',
            phone: '+51 954 321 098'
          }
        ]
      }
    ],
    followers: []
  },

  // Viaje pasado (hace 5 días)
  'PAST001': {
    id: 'PAST001',
    code: 'PAST001',
    route: 'Lima → Cusco',
    busCompany: 'Cruz del Sur',
    busNumber: 'CS-4567',
    departure: '20:00',
    departureDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    arrivalDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    originalETA: '06:00',
    aiPredictedETA: '06:15',
    status: 'completado',
    currentLocation: 'Cusco - Terminal',
    progress: 100,
    speed: 0,
    confidence: 95,
    hasIncidents: false,
    passengersOnBoard: [],
    followers: []
  },

  // Viaje futuro programado
  'FUTURE001': {
    id: 'FUTURE001',
    code: 'FUTURE001',
    route: 'Lima → Piura',
    busCompany: 'Molina',
    busNumber: 'B-7890',
    departure: '22:00',
    departureDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    originalETA: '08:00',
    aiPredictedETA: '08:00',
    status: 'programado',
    currentLocation: 'Lima',
    progress: 0,
    speed: 0,
    confidence: 100,
    hasIncidents: false,
    passengersOnBoard: [],
    followers: []
  },

  // Viaje futuro programado 2
  'FUTURE002': {
    id: 'FUTURE002',
    code: 'FUTURE002',
    route: 'Arequipa → Lima',
    busCompany: 'Oltursa',
    busNumber: 'OL-5500',
    departure: '20:30',
    departureDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    originalETA: '06:30',
    aiPredictedETA: '06:45',
    status: 'programado',
    currentLocation: 'Arequipa',
    progress: 0,
    speed: 0,
    confidence: 100,
    hasIncidents: false,
    passengersOnBoard: [],
    followers: []
  },

  'TRIP789': {
    id: 'TRIP789',
    code: 'TRIP789',
    route: 'Lima → Arequipa',
    busCompany: 'Oltursa',
    busNumber: 'OL-3345',
    departure: '22:00',
    departureDate: new Date().toISOString().split('T')[0], // Hoy
    originalETA: '08:30',
    aiPredictedETA: '08:20',
    status: 'en-ruta',
    currentLocation: 'Ica',
    progress: 28,
    speed: 75,
    confidence: 96,
    hasIncidents: false,
    passengersOnBoard: [
      {
        userId: 'P003',
        userName: 'Carlos Mendoza',
        boardedAt: new Date().toISOString(),
        notifiedContacts: [
          {
            contactId: 'C005',
            name: 'Rosa Mendoza',
            relation: 'Esposa',
            phone: '+51 910 987 654'
          }
        ]
      }
    ],
    followers: []
  }
}

// Active share links (simulación de base de datos)
const activeShareLinks: Map<string, ShareLink> = new Map()

// Función para generar link de compartir
export const generateShareLink = (tripCode: string, userId: string): string => {
  const link: ShareLink = {
    tripCode,
    sharedBy: userId,
    createdAt: new Date().toISOString(),
    isActive: true
  }
  activeShareLinks.set(tripCode, link)
  
  // Usar origin del navegador si está disponible, de lo contrario usar localhost
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/pasajero/${tripCode}`
  }
  return `/pasajero/${tripCode}`
}

// Obtener información de compartir
export const getShareInfo = (tripCode: string): ShareLink | null => {
  return activeShareLinks.get(tripCode) || null
}

// Authentication functions
export const authenticateUser = (email: string, password: string): User | null => {
  const user = MOCK_USERS.find(u => u.email === email && u.password === password)
  return user || null
}

export const getUserById = (userId: string): User | null => {
  return MOCK_USERS.find(u => u.id === userId) || null
}

export const getTripByCode = (code: string): Trip | null => {
  return MOCK_TRIPS[code] || null
}

export const getTripsByUserId = (userId: string): Trip[] => {
  const user = getUserById(userId)
  if (!user || !user.relatedTrips) return []
  
  return user.relatedTrips
    .map(tripCode => MOCK_TRIPS[tripCode])
    .filter(trip => trip !== undefined)
}

// ====== PERSISTENCIA EN LOCALSTORAGE ======

// Inicializar usuarios desde localStorage o usar datos por defecto
const initUsersFromStorage = (): User[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.USERS)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return [...MOCK_USERS]
    }
  }
  return [...MOCK_USERS]
}

// Guardar usuarios en localStorage
const saveUsersToStorage = (users: User[]) => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
}

// Reemplazar MOCK_USERS con datos persistentes
let USERS_DB = initUsersFromStorage()

// Sobrescribir MOCK_USERS para mantener compatibilidad
USERS_DB.forEach((user, index) => {
  MOCK_USERS[index] = user
})

// Inicializar datos desde localStorage o usar datos por defecto
const initTripsFromStorage = (): Record<string, Trip> => {
  const stored = localStorage.getItem(STORAGE_KEYS.TRIPS)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return { ...MOCK_TRIPS }
    }
  }
  return { ...MOCK_TRIPS }
}

// Guardar viajes en localStorage
const saveTripsToStorage = (trips: Record<string, Trip>) => {
  localStorage.setItem(STORAGE_KEYS.TRIPS, JSON.stringify(trips))
}

// Reemplazar MOCK_TRIPS con datos persistentes
let TRIPS_DB = initTripsFromStorage()

// Sobrescribir MOCK_TRIPS para mantener compatibilidad
Object.keys(TRIPS_DB).forEach(key => {
  MOCK_TRIPS[key] = TRIPS_DB[key]
})

// Session management (using localStorage)
export const saveSession = (user: User) => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user))
}

export const getSession = (): User | null => {
  const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
  if (!userStr) return null
  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export const clearSession = () => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
}

// Funciones para viajes
export const getAllTrips = (): Trip[] => {
  return Object.values(MOCK_TRIPS)
}

export const getTripsByCompany = (company: string): Trip[] => {
  return Object.values(MOCK_TRIPS).filter(trip => trip.busCompany === company)
}

export const getTripsByStatus = (status: Trip['status']): Trip[] => {
  return Object.values(MOCK_TRIPS).filter(trip => trip.status === status)
}

export const getCurrentTrip = (userId: string): Trip | null => {
  const trips = getAllTrips()
  
  // Buscar viajes donde el usuario esté a bordo o siguiendo
  const currentTrip = trips.find(trip => {
    if (trip.status !== 'en-ruta' && trip.status !== 'alerta') return false
    
    const isOnBoard = trip.passengersOnBoard.some(p => p.userId === userId)
    const isFollowing = trip.followers.some(f => f.userId === userId)
    
    return isOnBoard || isFollowing
  })
  
  return currentTrip || null
}

export const getPastTrips = (userId: string): Trip[] => {
  const trips = getAllTrips()
  
  // Buscar viajes completados donde el usuario haya estado a bordo
  return trips.filter(trip => {
    if (trip.status !== 'completado') return false
    return trip.passengersOnBoard.some(p => p.userId === userId)
  })
}

export const getFutureTrips = (): Trip[] => {
  const trips = getAllTrips()
  
  // Para viajes futuros, mostrar todos disponibles (no hay reservas aún)
  return trips.filter(trip => trip.status === 'programado')
}

export const getFollowedTrips = (userId: string): Trip[] => {
  const trips = getAllTrips()
  
  // Buscar viajes donde el usuario esté en la lista de seguidores
  return trips.filter(trip => {
    return trip.followers.some(f => f.userId === userId)
  })
}

export const searchTripByCode = (code: string): Trip | null => {
  const trip = getTripByCode(code)
  if (!trip) return null
  
  // Todos pueden ver todos los viajes
  return trip
}

// Funciones para abordar y seguir viajes
export const boardTrip = (tripCode: string, userId: string): boolean => {
  const trip = MOCK_TRIPS[tripCode]
  const user = getUserById(userId)
  
  if (!trip || !user) return false
  
  // Verificar si ya está a bordo
  const alreadyOnBoard = trip.passengersOnBoard.some(p => p.userId === userId)
  if (alreadyOnBoard) return false
  
  // Remover de seguidores si está siguiendo
  trip.followers = trip.followers.filter(f => f.userId !== userId)
  
  // Agregar a pasajeros a bordo
  trip.passengersOnBoard.push({
    userId: user.id,
    userName: user.name,
    boardedAt: new Date().toISOString(),
    notifiedContacts: []
  })
  
  // Guardar en localStorage
  saveTripsToStorage(MOCK_TRIPS)
  
  return true
}

export const followTrip = (tripCode: string, userId: string): boolean => {
  const trip = MOCK_TRIPS[tripCode]
  const user = getUserById(userId)
  
  if (!trip || !user) return false
  
  // Verificar si ya está siguiendo
  const alreadyFollowing = trip.followers.some(f => f.userId === userId)
  if (alreadyFollowing) return false
  
  // Verificar si está a bordo (no puede seguir si está a bordo)
  const isOnBoard = trip.passengersOnBoard.some(p => p.userId === userId)
  if (isOnBoard) return false
  
  // Agregar a seguidores
  trip.followers.push({
    userId: user.id,
    userName: user.name,
    followedAt: new Date().toISOString()
  })
  
  // Guardar en localStorage
  saveTripsToStorage(MOCK_TRIPS)
  
  return true
}

export const isUserOnBoard = (tripCode: string, userId: string): boolean => {
  const trip = getTripByCode(tripCode)
  if (!trip) return false
  
  return trip.passengersOnBoard.some(p => p.userId === userId)
}

export const isUserFollowing = (tripCode: string, userId: string): boolean => {
  const trip = getTripByCode(tripCode)
  if (!trip) return false
  
  return trip.followers.some(f => f.userId === userId)
}

export const unfollowTrip = (tripCode: string, userId: string): boolean => {
  const trip = MOCK_TRIPS[tripCode]
  if (!trip) return false
  
  const initialLength = trip.followers.length
  trip.followers = trip.followers.filter(f => f.userId !== userId)
  
  // Guardar en localStorage
  if (trip.followers.length < initialLength) {
    saveTripsToStorage(MOCK_TRIPS)
    return true
  }
  
  return false
}

export const unboardTrip = (tripCode: string, userId: string): boolean => {
  const trip = MOCK_TRIPS[tripCode]
  if (!trip) return false
  
  const initialLength = trip.passengersOnBoard.length
  trip.passengersOnBoard = trip.passengersOnBoard.filter(p => p.userId !== userId)
  
  // Guardar en localStorage
  if (trip.passengersOnBoard.length < initialLength) {
    saveTripsToStorage(MOCK_TRIPS)
    return true
  }
  
  return false
}

// Funciones para contactos
export const addContact = (userId: string, contact: Contact): Contact[] | null => {
  const user = getUserById(userId)
  if (!user) return null
  
  if (!user.contacts) user.contacts = []
  user.contacts.push(contact)
  
  // Guardar cambios en localStorage
  const index = MOCK_USERS.findIndex(u => u.id === userId)
  if (index !== -1) {
    MOCK_USERS[index] = user
    USERS_DB[index] = user
    saveUsersToStorage(USERS_DB)
    
    if (getSession()?.id === userId) {
      saveSession(user)
    }
  }
  
  return user.contacts
}

export const removeContact = (userId: string, contactId: string): Contact[] | null => {
  const user = getUserById(userId)
  if (!user || !user.contacts) return null
  
  user.contacts = user.contacts.filter(c => c.id !== contactId)
  
  // Guardar cambios en localStorage
  const index = MOCK_USERS.findIndex(u => u.id === userId)
  if (index !== -1) {
    MOCK_USERS[index] = user
    USERS_DB[index] = user
    saveUsersToStorage(USERS_DB)
    
    if (getSession()?.id === userId) {
      saveSession(user)
    }
  }
  
  return user.contacts
}

export const shareTripWithContact = (tripCode: string, contactId: string): boolean => {
  const trip = getTripByCode(tripCode)
  if (!trip) return false
  
  // Simular envío de notificación al contacto
  console.log(`Compartiendo viaje ${tripCode} con contacto ${contactId}`)
  return true
}

// Funciones para gestionar notificaciones de contactos en viajes
export const addContactToTripNotifications = (tripCode: string, contactId: string, userId: string): boolean => {
  const trip = MOCK_TRIPS[tripCode]
  const user = getUserById(userId)
  
  if (!trip || !user || !user.contacts) return false
  
  const contact = user.contacts.find(c => c.id === contactId)
  if (!contact) return false
  
  // Buscar al pasajero a bordo
  const passenger = trip.passengersOnBoard.find(p => p.userId === userId)
  if (!passenger) return false // Solo los pasajeros a bordo pueden gestionar contactos
  
  // Verificar si el contacto ya está en la lista de notificados
  const alreadyNotified = passenger.notifiedContacts.some(c => c.contactId === contactId)
  if (alreadyNotified) return false
  
  // Agregar contacto a la lista de notificados
  passenger.notifiedContacts.push({
    contactId: contact.id,
    name: contact.name,
    relation: contact.relation,
    phone: contact.phone,
    email: contact.email
  })
  
  // Guardar en localStorage
  saveTripsToStorage(MOCK_TRIPS)
  
  return true
}

export const removeContactFromTripNotifications = (tripCode: string, contactId: string, userId: string): boolean => {
  const trip = MOCK_TRIPS[tripCode]
  if (!trip) return false
  
  // Buscar al pasajero a bordo
  const passenger = trip.passengersOnBoard.find(p => p.userId === userId)
  if (!passenger) return false
  
  // Filtrar el contacto de la lista de notificados
  const initialLength = passenger.notifiedContacts.length
  passenger.notifiedContacts = passenger.notifiedContacts.filter(c => c.contactId !== contactId)
  
  // Guardar en localStorage
  if (passenger.notifiedContacts.length < initialLength) {
    saveTripsToStorage(MOCK_TRIPS)
    return true
  }
  
  return false
}

export const getNotifiedContactsForTrip = (tripCode: string, userId: string): Array<{contactId: string, name: string, relation: string, phone: string, email?: string}> => {
  const trip = getTripByCode(tripCode)
  if (!trip) return []
  
  const passenger = trip.passengersOnBoard.find(p => p.userId === userId)
  if (!passenger) return []
  
  return passenger.notifiedContacts
}

