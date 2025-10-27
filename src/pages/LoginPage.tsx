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
    <div className="min-h-screen bg-gradient-to-br from-guardian-blue-900 via-guardian-blue-800 to-guardian-blue-900 flex items-center justify-center p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Branding */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <div className="flex items-center gap-3 mb-8">
              <Shield className="w-16 h-16 text-guardian-green-400" />
              <div>
                <h1 className="text-5xl font-bold">Travesía</h1>
                <p className="text-guardian-blue-200">Seguridad Impulsada por IA</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">
              Bienvenido de vuelta
            </h2>
            <p className="text-guardian-blue-200 text-lg mb-8">
              Inicia sesión para monitorear tus viajes o los de tus seres queridos en tiempo real.
            </p>

            <div className="space-y-3">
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
                <p className="text-guardian-blue-100">Alertas proactivas de IA</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-guardian-green-500/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-guardian-green-400" />
                </div>
                <p className="text-guardian-blue-100">Comunicación automática a familia</p>
              </div>
            </div>
          </motion.div>

          {/* Right side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl shadow-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Iniciar Sesión</h3>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-guardian-red-50 border-l-4 border-guardian-red-500 rounded"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-guardian-red-600" />
                  <p className="text-sm text-guardian-red-700">{error}</p>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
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
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-guardian-blue-500 focus:outline-none transition-colors"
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
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-guardian-blue-500 focus:outline-none transition-colors"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
            <div className="mt-8 pt-8 border-t-2 border-gray-100">
              <p className="text-sm font-semibold text-gray-600 mb-4">
                🧪 Cuentas de Prueba (Demo):
              </p>
              <div className="space-y-2 text-xs">
                <button
                  onClick={() => quickLogin('ana.torres@email.com', 'ana123')}
                  className="w-full text-left p-3 bg-guardian-orange-50 hover:bg-guardian-orange-100 rounded-lg transition-colors"
                >
                  <p className="font-semibold text-guardian-orange-900">👤 Pasajera: Ana Torres</p>
                  <p className="text-gray-600">ana.torres@email.com / ana123</p>
                  <p className="text-guardian-red-600 text-xs mt-1">⚠️ Viaje con incidencia (bloqueo)</p>
                </button>

                <button
                  onClick={() => quickLogin('jonathan.perez@email.com', 'jonathan123')}
                  className="w-full text-left p-3 bg-guardian-green-50 hover:bg-guardian-green-100 rounded-lg transition-colors"
                >
                  <p className="font-semibold text-guardian-green-900">👤 Pasajero: Jonathan Pérez</p>
                  <p className="text-gray-600">jonathan.perez@email.com / jonathan123</p>
                  <p className="text-guardian-green-600 text-xs mt-1">✅ Viaje normal (sin incidencias)</p>
                </button>

                <button
                  onClick={() => quickLogin('roberto.torres@email.com', 'roberto123')}
                  className="w-full text-left p-3 bg-guardian-blue-50 hover:bg-guardian-blue-100 rounded-lg transition-colors"
                >
                  <p className="font-semibold text-guardian-blue-900">👨‍👧 Familiar: Roberto Torres</p>
                  <p className="text-gray-600">roberto.torres@email.com / roberto123</p>
                  <p className="text-gray-600 text-xs mt-1">Monitoreando a Ana (con incidencia)</p>
                </button>

                <button
                  onClick={() => quickLogin('admin@molina.com', 'admin123')}
                  className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                >
                  <p className="font-semibold text-purple-900">⚙️ Admin: Panel de Control</p>
                  <p className="text-gray-600">admin@molina.com / admin123</p>
                  <p className="text-gray-600 text-xs mt-1">Vista de administrador empresarial</p>
                </button>
              </div>
            </div>

            <div className="mt-6 text-center">
              <a href="/" className="text-sm text-guardian-blue-600 hover:underline">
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
