import { motion } from 'framer-motion'
import { Shield, LogIn, Mail, Lock, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authenticateUser, saveSession } from '../utils/mockAuth'

const LoginPage = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate network delay
    setTimeout(() => {
      const user = authenticateUser(email, password)

      if (user) {
        saveSession(user)

        // Redirect based on role
        if (user.role === 'admin') {
          navigate('/admin')
        } else if (user.role === 'passenger') {
          // Redirect to trips page
          navigate('/mis-viajes')
        }
      } else {
        setError('Credenciales incorrectas. Verifica tu email y contraseña.')
      }

      setIsLoading(false)
    }, 800)
  }

  const quickLogin = (testEmail: string, testPassword: string) => {
    setEmail(testEmail)
    setPassword(testPassword)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-guardian-blue-900 via-guardian-blue-800 to-guardian-blue-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Fondo decorativo (no tapa el gradiente, solo suma detalle) */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      <div className="pointer-events-none absolute -top-32 -left-32 w-72 h-72 bg-guardian-green-500/20 blur-3xl rounded-full" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-72 h-72 bg-guardian-orange-400/20 blur-3xl rounded-full" />

      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-center">
          {/* Left side - Branding */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-white"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shadow-lg">
                <Shield className="w-8 h-8 md:w-10 md:h-10 text-guardian-green-400" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
                  Travesía
                </h1>
                <p className="text-guardian-blue-200 text-sm md:text-base">
                  Seguridad Impulsada por IA
                </p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
              Bienvenido de vuelta
            </h2>
            <p className="text-guardian-blue-200 text-sm md:text-lg mb-8 max-w-md">
              Inicia sesión para monitorear tus viajes o los de tus seres queridos en tiempo real,
              con alertas inteligentes y comunicación automática.
            </p>

            <div className="space-y-3 text-sm md:text-base">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-guardian-green-500/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-guardian-green-400" />
                </div>
                <p className="text-guardian-blue-100">Monitoreo en tiempo real 24/7</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-guardian-green-500/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-guardian-green-400" />
                </div>
                <p className="text-guardian-blue-100">Alertas proactivas de IA ante incidencias</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-guardian-green-500/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-guardian-green-400" />
                </div>
                <p className="text-guardian-blue-100">
                  Comunicación automática y clara hacia la familia
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-2xl lg:rounded-3xl shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Iniciar Sesión</h3>
              <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                Conexión segura
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-guardian-red-50 border border-guardian-red-200 rounded-xl"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-guardian-red-600 mt-0.5" />
                  <p className="text-sm text-guardian-red-700">{error}</p>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-sm md:text-base
                               focus:border-guardian-blue-500 focus:ring-2 focus:ring-guardian-blue-200 focus:outline-none
                               transition-all"
                    placeholder="tu@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-sm md:text-base
                               focus:border-guardian-blue-500 focus:ring-2 focus:ring-guardian-blue-200 focus:outline-none
                               transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary py-3 rounded-xl flex items-center justify-center gap-2 text-sm md:text-base
                           disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-guardian-green-500/30"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    Iniciar Sesión
                  </>
                )}
              </button>
            </form>

            {/* Quick Login - Testing Only */}
            <div className="mt-8 pt-7 border-t border-gray-100">
              <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <span className="text-lg">🧪</span> Cuentas de Prueba (Demo)
              </p>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <button
                  onClick={() => quickLogin('ana.torres@email.com', 'ana123')}
                  className="text-left p-3 rounded-xl bg-guardian-orange-50 hover:bg-guardian-orange-100 transition-colors border border-guardian-orange-100"
                >
                  <p className="font-semibold text-guardian-orange-900">
                    👤 Pasajera: Ana Torres
                  </p>
                  <p className="text-gray-600">ana.torres@email.com / ana123</p>
                  <p className="text-guardian-red-600 text-[11px] mt-1">
                    ⚠️ Viaje con incidencia (bloqueo)
                  </p>
                </button>

                <button
                  onClick={() => quickLogin('jonathan.perez@email.com', 'jonathan123')}
                  className="text-left p-3 rounded-xl bg-guardian-green-50 hover:bg-guardian-green-100 transition-colors border border-guardian-green-100"
                >
                  <p className="font-semibold text-guardian-green-900">
                    👤 Pasajero: Jonathan Pérez
                  </p>
                  <p className="text-gray-600">jonathan.perez@email.com / jonathan123</p>
                  <p className="text-guardian-green-600 text-[11px] mt-1">
                    ✅ Viaje normal (sin incidencias)
                  </p>
                </button>

                <button
                  onClick={() => quickLogin('roberto.torres@email.com', 'roberto123')}
                  className="text-left p-3 rounded-xl bg-guardian-blue-50 hover:bg-guardian-blue-100 transition-colors border border-guardian-blue-100"
                >
                  <p className="font-semibold text-guardian-blue-900">
                    👨‍👧 Familiar: Roberto Torres
                  </p>
                  <p className="text-gray-600">roberto.torres@email.com / roberto123</p>
                  <p className="text-gray-600 text-[11px] mt-1">
                    Monitoreando a Ana (con incidencia)
                  </p>
                </button>

                <button
                  onClick={() => quickLogin('admin@molina.com', 'admin123')}
                  className="text-left p-3 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors border border-purple-100"
                >
                  <p className="font-semibold text-purple-900">⚙️ Admin: Panel de Control</p>
                  <p className="text-gray-600">admin@molina.com / admin123</p>
                  <p className="text-gray-600 text-[11px] mt-1">
                    Vista de administrador empresarial
                  </p>
                </button>
              </div>
            </div>

            <div className="mt-6 text-center">
              <a
                href="/"
                className="text-sm text-guardian-blue-600 hover:text-guardian-blue-800 hover:underline"
              >
                ← Volver al inicio
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
