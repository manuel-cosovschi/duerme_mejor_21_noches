import { Quote } from 'lucide-react'

export default function TestimonialCard({ quote, name, role, className = '' }) {
  return (
    <div className={`glass rounded-2xl p-6 flex flex-col gap-4 ${className}`}>
      <Quote className="w-6 h-6 text-indigo-400 opacity-60" />
      <p className="text-slate-300 text-sm leading-relaxed italic">"{quote}"</p>
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500/40 to-purple-500/40 flex items-center justify-center text-sm font-semibold text-white">
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium text-white">{name}</p>
          {role && <p className="text-xs text-slate-500">{role}</p>}
        </div>
      </div>
      <p className="text-xs text-slate-600 italic">* Ejemplo visual. Testimonio a reemplazar con reales.</p>
    </div>
  )
}
