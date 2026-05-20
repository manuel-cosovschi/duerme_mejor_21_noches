import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Moon, Menu, X, LayoutDashboard, BookOpen, BarChart2, BookMarked, Music, Package, TrendingUp, User, LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

const privateLinks = [
  { to: '/dashboard', label: 'Inicio', icon: LayoutDashboard },
  { to: '/programa', label: 'Programa', icon: BookOpen },
  { to: '/tracker', label: 'Tracker', icon: BarChart2 },
  { to: '/diario', label: 'Diario', icon: BookMarked },
  { to: '/audios', label: 'Audios', icon: Music },
  { to: '/recursos', label: 'Recursos', icon: Package },
  { to: '/progreso', label: 'Progreso', icon: TrendingUp },
]

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)

  const handleLogout = () => { logout(); navigate('/'); setOpen(false) }
  const isActive = (path) => location.pathname === path

  if (isAuthenticated) {
    return (
      <nav className="sticky top-0 z-50 glass-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link to="/dashboard" className="flex items-center gap-2 font-semibold text-white">
              <Moon className="w-5 h-5 text-indigo-400" />
              <span className="text-sm hidden sm:block">Duerme Mejor</span>
            </Link>
            <div className="hidden lg:flex items-center gap-0.5">
              {privateLinks.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${isActive(to) ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                  <Icon className="w-3.5 h-3.5" />{label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative hidden lg:block">
                <button onClick={() => setUserMenu(!userMenu)} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/30 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-indigo-300" />
                  </div>
                  <span className="text-xs text-slate-300">Perfil</span>
                </button>
                {userMenu && (
                  <div className="absolute right-0 top-full mt-2 w-44 glass-dark rounded-xl border border-white/10 shadow-2xl py-1 z-50">
                    <Link to="/perfil" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
                      <User className="w-4 h-4" /> Mi perfil
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 transition-colors">
                      <LogOut className="w-4 h-4" /> Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
              <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-slate-400 hover:text-white">
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
          {open && (
            <div className="lg:hidden border-t border-white/5 py-3 space-y-1">
              {privateLinks.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to} onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive(to) ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                  <Icon className="w-4 h-4" />{label}
                </Link>
              ))}
              <div className="border-t border-white/5 pt-3 mt-3">
                <Link to="/perfil" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5"><User className="w-4 h-4" /> Mi perfil</Link>
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-white/5"><LogOut className="w-4 h-4" /> Cerrar sesión</button>
              </div>
            </div>
          )}
        </div>
      </nav>
    )
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f1729]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-semibold text-white">
            <Moon className="w-5 h-5 text-indigo-400" />
            <span className="text-sm">Duerme Mejor en 21 Noches</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">Acceder</Link>
            <a href="https://pay.hotmart.com/LINK-DE-CHECKOUT" className="btn-gradient px-4 py-2 text-sm font-semibold text-white rounded-xl shadow-lg shadow-indigo-900/40 hover:scale-[1.02] transition-all duration-200">Comprar</a>
          </div>
        </div>
      </div>
    </nav>
  )
}
