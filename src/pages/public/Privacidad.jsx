import { Link } from 'react-router-dom'
import { Moon } from 'lucide-react'

export default function Privacidad() {
  return (
    <div className="min-h-screen bg-[#0f1729] py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 text-sm transition-colors">
          <Moon className="w-4 h-4 text-indigo-400" /> Duerme Mejor en 21 Noches
        </Link>
        <h1 className="text-3xl font-bold text-white mb-2">Política de Privacidad</h1>
        <p className="text-slate-500 text-sm mb-8">Última actualización: Enero 2025</p>
        <div className="prose prose-invert prose-slate max-w-none space-y-6">
          {[
            { t: '1. Información que recopilamos', c: 'Este producto digital almacena únicamente los datos que vos ingresás directamente en la plataforma (nombre, email, registros de tracker, entradas de diario). Estos datos se guardan en tu propio dispositivo mediante localStorage y no son enviados a ningún servidor externo.' },
            { t: '2. Uso de la información', c: 'Los datos que registrás en la plataforma (tracker de sueño, diario nocturno, progreso del programa) son de uso exclusivamente personal y privado. No son compartidos, vendidos ni procesados por terceros.' },
            { t: '3. Datos de compra', c: 'Las transacciones de compra son procesadas por Hotmart, una plataforma de pagos digital. Los datos de pago son gestionados exclusivamente por Hotmart bajo sus propias políticas de privacidad y seguridad.' },
            { t: '4. Cookies', c: 'Esta plataforma puede usar cookies técnicas necesarias para el funcionamiento básico. No usamos cookies de seguimiento publicitario.' },
            { t: '5. Tus derechos', c: 'Podés eliminar en cualquier momento todos tus datos locales desde la sección Perfil > Resetear progreso. Esto borra permanentemente todos tus registros almacenados en el dispositivo.' },
            { t: '6. Contacto', c: 'Para consultas sobre privacidad, escribinos a hola@duermemejor.com.' },
          ].map(s => (
            <div key={s.t} className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-3">{s.t}</h2>
              <p className="text-slate-400 text-sm leading-relaxed">{s.c}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 flex gap-4">
          <Link to="/" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Inicio</Link>
          <Link to="/terminos" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Términos de uso</Link>
        </div>
      </div>
    </div>
  )
}
