import { Link } from 'react-router-dom'
import { Moon } from 'lucide-react'

export default function Terminos() {
  return (
    <div className="min-h-screen bg-[#0f1729] py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 text-sm transition-colors">
          <Moon className="w-4 h-4 text-indigo-400" /> Duerme Mejor en 21 Noches
        </Link>
        <h1 className="text-3xl font-bold text-white mb-2">Términos de Uso</h1>
        <p className="text-slate-500 text-sm mb-8">Última actualización: Enero 2025</p>
        <div className="space-y-4">
          {[
            { t: '1. Naturaleza del producto', c: 'Duerme Mejor en 21 Noches es un programa educativo digital sobre higiene del sueño y construcción de hábitos. No es un producto médico, no diagnostica enfermedades, no trata trastornos del sueño y no reemplaza ningún tipo de atención profesional de la salud.' },
            { t: '2. Condiciones de acceso', c: 'Al adquirir el producto recibís acceso personal e intransferible a la plataforma digital. No está permitido compartir el acceso, redistribuir el contenido ni reproducirlo total o parcialmente sin autorización.' },
            { t: '3. Limitación de responsabilidad', c: 'Los resultados del programa varían según cada persona. No garantizamos resultados específicos. El uso del programa es bajo tu propia responsabilidad. Ante cualquier síntoma de salud, consultá con un profesional.' },
            { t: '4. Propiedad intelectual', c: 'Todo el contenido del programa (textos, audios, materiales descargables, diseño de la plataforma) es propiedad del creador. Queda prohibida su reproducción sin autorización expresa.' },
            { t: '5. Política de reembolso', c: 'Los reembolsos se gestionan según las políticas de Hotmart, la plataforma de pago utilizada. Consultá directamente con Hotmart para solicitudes de devolución.' },
            { t: '6. Modificaciones', c: 'Nos reservamos el derecho de modificar estos términos. Los cambios significativos serán comunicados con anticipación.' },
            { t: '7. Contacto', c: 'Para consultas sobre estos términos, escribinos a hola@duermemejor.com.' },
          ].map(s => (
            <div key={s.t} className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-3">{s.t}</h2>
              <p className="text-slate-400 text-sm leading-relaxed">{s.c}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 flex gap-4">
          <Link to="/" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Inicio</Link>
          <Link to="/privacidad" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Privacidad</Link>
        </div>
      </div>
    </div>
  )
}
