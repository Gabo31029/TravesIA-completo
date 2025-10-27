import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import PassengerDashboard from './pages/PassengerDashboard'
import AdminDashboard from './pages/AdminDashboard'
import UserTripsPage from './pages/UserTripsPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/mis-viajes" element={<UserTripsPage />} />
        <Route path="/pasajero/:tripCode" element={<PassengerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  )
}

export default App
