import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Moon, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const result = login({ email, password })
    setLoading(false)
    if (result.success) navigate('/dashboard')
    else setError(result.error)
  }

  const handleDemo = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 400))
    login({ demo: true })
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-night flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #0f1729 0%, #1a1f3a 50%, #0d1524 100%)' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <Moon className="w-6 h-6 text-indigo-400" />
            <span className="font-semibold text-white">Duerme Mejor en 21 Noches</span>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Bienvenido de nuevo</h1>
          <p className="text-slate-400 text-sm">Ingresá con tu cuenta para continuar.</p>
        </div>

        <div className="glass rounded-2xl p-6 space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-300 text-sm px-4 py-3 rounded-xl">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="tu@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all" />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">Contraseña</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••"
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full btn-gradient py-3 rounded-xl text-white font-semibold text-sm shadow-lg shadow-indigo-900/40 hover:scale-[1.01] transition-all duration-200 disabled:opacity-50">
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-slate-600">o</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <button onClick={handleDemo} disabled={loading}
            className="w-full py-3 rounded-xl border border-indigo-500/30 text-indigo-300 text-sm font-medium hover:bg-indigo-500/10 transition-all duration-200">
            Acceder como demo
          </button>
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          ¿No tenés acceso aún?{' '}
          <a href="https://pay.hotmart.com/LINK-DE-CHECKOUT" className="text-indigo-400 hover:text-indigo-300">Obtener el programa</a>
        </p>
      </div>
    </div>
  )
}
