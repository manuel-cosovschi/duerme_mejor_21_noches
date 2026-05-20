import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import Landing from './pages/public/Landing'
import Login from './pages/public/Login'
import Gracias from './pages/public/Gracias'
import Privacidad from './pages/public/Privacidad'
import Terminos from './pages/public/Terminos'

import Dashboard from './pages/private/Dashboard'
import Programa from './pages/private/Programa'
import NightDetail from './pages/private/NightDetail'
import Tracker from './pages/private/Tracker'
import Diario from './pages/private/Diario'
import Audios from './pages/private/Audios'
import Recursos from './pages/private/Recursos'
import Progreso from './pages/private/Progreso'
import Perfil from './pages/private/Perfil'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

function PublicLayout({ children, showFooter = true }) {
  return (
    <div className="min-h-screen bg-[#0f1729]">
      <Navbar />
      <main>{children}</main>
      {showFooter && <Footer />}
    </div>
  )
}

function PrivateLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0f1729]">
      <Navbar />
      <main>{children}</main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout><Landing /></PublicLayout>} />
      <Route path="/login" element={<Login />} />
      <Route path="/gracias" element={<Gracias />} />
      <Route path="/privacidad" element={<PublicLayout showFooter={false}><Privacidad /></PublicLayout>} />
      <Route path="/terminos" element={<PublicLayout showFooter={false}><Terminos /></PublicLayout>} />

      <Route path="/dashboard" element={<ProtectedRoute><PrivateLayout><Dashboard /></PrivateLayout></ProtectedRoute>} />
      <Route path="/programa" element={<ProtectedRoute><PrivateLayout><Programa /></PrivateLayout></ProtectedRoute>} />
      <Route path="/noche/:id" element={<ProtectedRoute><PrivateLayout><NightDetail /></PrivateLayout></ProtectedRoute>} />
      <Route path="/tracker" element={<ProtectedRoute><PrivateLayout><Tracker /></PrivateLayout></ProtectedRoute>} />
      <Route path="/diario" element={<ProtectedRoute><PrivateLayout><Diario /></PrivateLayout></ProtectedRoute>} />
      <Route path="/audios" element={<ProtectedRoute><PrivateLayout><Audios /></PrivateLayout></ProtectedRoute>} />
      <Route path="/recursos" element={<ProtectedRoute><PrivateLayout><Recursos /></PrivateLayout></ProtectedRoute>} />
      <Route path="/progreso" element={<ProtectedRoute><PrivateLayout><Progreso /></PrivateLayout></ProtectedRoute>} />
      <Route path="/perfil" element={<ProtectedRoute><PrivateLayout><Perfil /></PrivateLayout></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
