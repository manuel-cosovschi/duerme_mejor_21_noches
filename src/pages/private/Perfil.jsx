import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, LogOut, RotateCcw, Moon, Calendar } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useProgress } from '../../hooks/useProgress'

export default function Perfil() {
  const { user, logout, updateUser } = useAuth()
  const { completedCount, resetProgress } = useProgress()
  const navigate = useNavigate()
  const [name, setName] = useState(user?.name || '')
  const [saved, setSaved] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    updateUser({ name })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleReset = () => {
    if (confirmReset) {
      resetProgress()
      setConfirmReset(false)
    } else {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 5000)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const joinedDate = user?.joinedAt ? new Date(user.joinedAt).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Mi Perfil</h1>
          <p className="text-slate-400 text-sm">Configurá tu cuenta y administrá tu progreso.</p>
        </div>

        <div className="glass rounded-2xl p-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500/40 to-purple-500/40 flex items-center justify-center text-2xl font-bold text-white">
            {user?.name ? user.name.charAt(0).toUpperCase() : <User className="w-6 h-6" />}
          </div>
          <div>
            <p className="font-semibold text-white">{user?.name || 'Usuario'}</p>
            <p className="text-sm text-slate-400">{user?.email}</p>
            {user?.isDemo && <span className="text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-full px-2 py-0.5 mt-1 inline-block">Cuenta demo</span>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-4 text-center">
            <Moon className="w-5 h-5 text-indigo-400 mx-auto mb-2" />
            <p className="text-xl font-bold text-white">{completedCount}/21</p>
            <p className="text-xs text-slate-500 mt-1">Noches completadas</p>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <Calendar className="w-5 h-5 text-sky-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-white">{joinedDate}</p>
            <p className="text-xs text-slate-500 mt-1">Fecha de inicio</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="glass rounded-2xl p-6 space-y-4">
          <p className="text-sm font-semibold text-white mb-1">Datos personales</p>
          <div>
            <label className="block text-sm text-slate-400 mb-2">Nombre</label>
            <input value={name} onChange={e => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all" />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-2">Email</label>
            <input value={user?.email || ''} disabled
              className="w-full px-4 py-3 rounded-xl bg-white/3 border border-white/5 text-slate-500 text-sm cursor-not-allowed" />
          </div>
          <button type="submit"
            className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${saved ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300' : 'btn-gradient text-white shadow-lg shadow-indigo-900/40'}`}>
            {saved ? '✓ Guardado' : 'Guardar cambios'}
          </button>
        </form>

        <div className="glass rounded-2xl p-6 space-y-3">
          <p className="text-sm font-semibold text-white mb-1">Zona de peligro</p>
          <button onClick={handleReset}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${confirmReset ? 'bg-red-500/20 border border-red-500/40 text-red-300' : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'}`}>
            <RotateCcw className="w-4 h-4" />
            {confirmReset ? 'Confirmar: esto borra todo tu progreso' : 'Resetear progreso'}
          </button>
          <button onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium bg-white/5 border border-white/10 text-slate-400 hover:text-red-400 hover:bg-red-500/5 hover:border-red-500/20 transition-all duration-200">
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  )
}
