import { Link } from 'react-router-dom'
import { Moon } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#080e1e] border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-3">
              <Moon className="w-5 h-5 text-indigo-400" />
              <span className="font-semibold text-white text-sm">Duerme Mejor en 21 Noches</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Un programa educativo de bienestar para ayudarte a construir una rutina nocturna más estable.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-8">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Legal</p>
              <div className="flex flex-col gap-2">
                <Link to="/terminos" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Términos de uso</Link>
                <Link to="/privacidad" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Política de privacidad</Link>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Contacto</p>
              <a href="mailto:hola@duermemejor.com" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">hola@duermemejor.com</a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/5">
          <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
            <strong className="text-slate-500">Aviso:</strong> Este producto es educativo y de bienestar. No reemplaza diagnóstico, tratamiento ni acompañamiento médico o psicológico profesional. Si tenés síntomas persistentes, consultá con un profesional de la salud.
          </p>
          <p className="text-xs text-slate-700 mt-3">© 2025 Duerme Mejor en 21 Noches. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
