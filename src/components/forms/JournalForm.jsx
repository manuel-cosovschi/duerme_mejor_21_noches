import { useState } from 'react'

const prompts = [
  { key: 'q1', label: '¿Qué cosas quedaron dando vueltas en tu cabeza hoy?', placeholder: 'Escribí lo que no pudiste soltar...' },
  { key: 'q2', label: '¿Qué podés dejar para mañana?', placeholder: 'Cosas que no necesitás resolver esta noche...' },
  { key: 'q3', label: '¿Qué salió bien hoy?', placeholder: 'Un momento, una conversación, algo pequeño...' },
  { key: 'q4', label: '¿Qué necesitás soltar antes de dormir?', placeholder: 'Una preocupación, una emoción, una situación...' },
  { key: 'q5', label: 'Una intención simple para mañana.', placeholder: 'Una sola cosa que querés hacer o sentir...' },
]

export default function JournalForm({ onSave }) {
  const [answers, setAnswers] = useState({ q1: '', q2: '', q3: '', q4: '', q5: '' })
  const [saved, setSaved] = useState(false)
  const [active, setActive] = useState('q1')

  const set = (key, val) => setAnswers(prev => ({ ...prev, [key]: val }))
  const filled = Object.values(answers).filter(v => v.trim().length > 0).length

  const handleSubmit = (e) => {
    e.preventDefault()
    if (filled === 0) return
    onSave({ answers, date: new Date().toISOString() })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {prompts.map((p, i) => (
        <div key={p.key} onClick={() => setActive(p.key)}
          className={`rounded-2xl border p-5 cursor-pointer transition-all duration-200 ${active === p.key ? 'border-indigo-500/40 bg-indigo-500/5' : 'border-white/10 bg-white/3 hover:border-white/20'}`}>
          <div className="flex items-start gap-3 mb-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold flex items-center justify-center">{i + 1}</span>
            <p className="text-sm font-medium text-slate-200 leading-relaxed">{p.label}</p>
          </div>
          <textarea
            value={answers[p.key]}
            onChange={e => set(p.key, e.target.value)}
            onClick={e => e.stopPropagation()}
            rows={active === p.key ? 4 : 2}
            placeholder={active === p.key ? p.placeholder : ''}
            className="w-full bg-transparent text-slate-300 text-sm placeholder-slate-600 focus:outline-none resize-none transition-all duration-200"
          />
          {answers[p.key] && (
            <div className="h-0.5 w-full bg-indigo-500/30 rounded-full mt-2" />
          )}
        </div>
      ))}

      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-slate-500">{filled}/5 prompts respondidos</p>
        <button type="submit" disabled={filled === 0}
          className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${saved ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300' : filled > 0 ? 'btn-gradient text-white shadow-lg shadow-indigo-900/40 hover:scale-[1.02]' : 'bg-white/5 text-slate-600 cursor-not-allowed'}`}>
          {saved ? '✓ Guardado' : 'Guardar entrada'}
        </button>
      </div>
    </form>
  )
}
