import { Link } from 'react-router-dom'
import { Moon, CheckCircle, Mail } from 'lucide-react'

export default function Gracias() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #0f1729 0%, #1a1f3a 50%, #0d1524 100%)' }}>
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-emerald-400" />
        </div>
        <div className="flex items-center justify-center gap-2 mb-4">
          <Moon className="w-5 h-5 text-indigo-400" />
          <span className="text-sm text-slate-400">Duerme Mejor en 21 Noches</span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">Tu acceso está listo</h1>
        <p className="text-slate-400 leading-relaxed mb-6">
          Gracias por sumarte a Duerme Mejor en 21 Noches. Revisá tu correo para acceder a la plataforma o ingresá desde el botón de abajo.
        </p>
        <div className="glass rounded-2xl p-5 mb-6 flex items-start gap-3 text-left">
          <Mail className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-slate-400">
            Si compraste por Hotmart, usá el email de compra para acceder. En algunos casos el correo puede tardar unos minutos.
          </p>
        </div>
        <Link to="/login" className="inline-block w-full btn-gradient py-3.5 rounded-xl text-white font-semibold shadow-lg shadow-indigo-900/40 hover:scale-[1.01] transition-all duration-200">
          Ir a mi dashboard
        </Link>
        <Link to="/" className="block text-sm text-slate-500 hover:text-slate-400 mt-4 transition-colors">Volver al inicio</Link>
      </div>
    </div>
  )
}
