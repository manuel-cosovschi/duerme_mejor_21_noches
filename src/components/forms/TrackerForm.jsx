import { useState } from 'react'

const defaultForm = {
  date: new Date().toISOString().split('T')[0],
  bedtime: '',
  sleepTime: '',
  wakeTime: '',
  sleepQuality: 5,
  morningEnergy: 5,
  screens: false,
  caffeine: false,
  lateExercise: false,
  usedAudio: false,
  notes: '',
}

export default function TrackerForm({ onSave, initialData }) {
  const [form, setForm] = useState(initialData || defaultForm)
  const [saved, setSaved] = useState(false)

  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const RangeInput = ({ label, field, min = 1, max = 10, color = 'indigo' }) => {
    const colors = { indigo: 'accent-indigo-500', emerald: 'accent-emerald-500' }
    return (
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm text-slate-300">{label}</label>
          <span className={`text-lg font-bold ${form[field] >= 7 ? 'text-emerald-400' : form[field] >= 5 ? 'text-amber-400' : 'text-red-400'}`}>{form[field]}/10</span>
        </div>
        <input type="range" min={min} max={max} value={form[field]}
          onChange={e => set(field, parseInt(e.target.value))}
          className={`w-full h-2 rounded-full ${colors[color]} bg-white/10 cursor-pointer`} />
        <div className="flex justify-between text-xs text-slate-600 mt-1">
          <span>Malo</span><span>Regular</span><span>Excelente</span>
        </div>
      </div>
    )
  }

  const Toggle = ({ label, field }) => (
    <button type="button" onClick={() => set(field, !form[field])}
      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl border transition-all duration-200 text-sm ${form[field] ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}>
      <span>{label}</span>
      <div className={`w-10 h-5 rounded-full transition-all duration-200 flex items-center px-0.5 ${form[field] ? 'bg-indigo-500' : 'bg-white/20'}`}>
        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-200 ${form[field] ? 'translate-x-5' : 'translate-x-0'}`} />
      </div>
    </button>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[['Fecha', 'date', 'date'], ['Me acosté a las', 'bedtime', 'time'], ['Me desperté a las', 'wakeTime', 'time']].map(([label, field, type]) => (
          <div key={field}>
            <label className="block text-sm text-slate-400 mb-2">{label}</label>
            <input type={type} value={form[field]} onChange={e => set(field, e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-white/8 transition-all" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 glass rounded-2xl p-5">
        <RangeInput label="Calidad del sueño" field="sleepQuality" color="indigo" />
        <RangeInput label="Energía al despertar" field="morningEnergy" color="emerald" />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-300 mb-3">Hábitos de ayer</p>
        <Toggle label="Usé pantallas antes de dormir" field="screens" />
        <Toggle label="Tomé cafeína después de las 16:00" field="caffeine" />
        <Toggle label="Hice ejercicio intenso tarde" field="lateExercise" />
        <Toggle label="Escuché un audio guiado" field="usedAudio" />
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-2">Notas (opcional)</label>
        <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} placeholder="¿Algo que quieras recordar sobre esta noche?"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 resize-none transition-all" />
      </div>

      <button type="submit"
        className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${saved ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300' : 'btn-gradient text-white shadow-lg shadow-indigo-900/40 hover:scale-[1.01]'}`}>
        {saved ? '✓ Guardado correctamente' : 'Guardar registro'}
      </button>
    </form>
  )
}
