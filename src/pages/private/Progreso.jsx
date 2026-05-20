import { TrendingUp, Moon, Zap, CheckCircle, BarChart2 } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import ProgressBar from '../../components/ui/ProgressBar'

const messages = [
  'La consistencia vale más que hacerlo perfecto.',
  'No buscás una noche perfecta, buscás una rutina repetible.',
  'Cada registro te ayuda a entender mejor tu descanso.',
  'El hábito se construye noche a noche, no en una sola noche perfecta.',
  'El progreso no siempre es lineal. Lo importante es la dirección.',
]

export default function Progreso() {
  const { completedCount, progressPercent, streak, avgSleepQuality, avgEnergy, trackerEntries, journalEntries } = useProgress()

  const message = messages[Math.floor(Math.random() * messages.length)]

  const weekEntries = (week) => {
    if (trackerEntries.length === 0) return []
    const sorted = [...trackerEntries].sort((a, b) => new Date(a.date) - new Date(b.date))
    const start = (week - 1) * 7
    return sorted.slice(start, start + 7)
  }

  const w1 = weekEntries(1), w2 = weekEntries(2), w3 = weekEntries(3)
  const avgWeek = (entries) => entries.length > 0 ? Math.round((entries.reduce((s, e) => s + e.sleepQuality, 0) / entries.length) * 10) / 10 : null

  const habits = [
    { label: 'Sin pantallas', count: trackerEntries.filter(e => !e.screens).length, icon: '📵' },
    { label: 'Sin cafeína tarde', count: trackerEntries.filter(e => !e.caffeine).length, icon: '☕' },
    { label: 'Audio guiado usado', count: trackerEntries.filter(e => e.usedAudio).length, icon: '🎧' },
    { label: 'Entradas de diario', count: journalEntries.length, icon: '📓' },
  ]

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Tu Progreso</h1>
          <p className="text-slate-400 text-sm">Un resumen de tu camino en el programa.</p>
        </div>

        <div className="glass rounded-2xl p-6 border border-indigo-500/20">
          <div className="flex justify-between items-center mb-4">
            <p className="font-semibold text-white">Programa completado</p>
            <span className="text-indigo-300 font-bold text-lg">{progressPercent}%</span>
          </div>
          <ProgressBar value={completedCount} max={21} showPercent={false} size="lg" />
          <p className="text-xs text-slate-500 mt-3">{completedCount} de 21 noches completadas</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Noches completadas', value: completedCount, icon: CheckCircle, color: 'text-emerald-400' },
            { label: 'Mejor racha', value: streak, icon: TrendingUp, color: 'text-amber-400' },
            { label: 'Calidad promedio', value: avgSleepQuality > 0 ? `${avgSleepQuality}/10` : '—', icon: Moon, color: 'text-indigo-400' },
            { label: 'Energía promedio', value: avgEnergy > 0 ? `${avgEnergy}/10` : '—', icon: Zap, color: 'text-sky-400' },
          ].map(s => {
            const Icon = s.icon
            return (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <Icon className={`w-5 h-5 ${s.color} mx-auto mb-2`} />
                <p className="text-xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-slate-500 mt-1 leading-tight">{s.label}</p>
              </div>
            )
          })}
        </div>

        {trackerEntries.length >= 7 && (
          <div className="glass rounded-2xl p-6">
            <p className="text-sm font-semibold text-white mb-4">Calidad de sueño por semana</p>
            <div className="space-y-4">
              {[['Semana 1', w1], ['Semana 2', w2], ['Semana 3', w3]].map(([label, entries]) => {
                const avg = avgWeek(entries)
                return avg !== null ? (
                  <div key={label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-slate-400">{label}</span>
                      <span className={`text-xs font-semibold ${avg >= 7 ? 'text-emerald-400' : avg >= 5 ? 'text-amber-400' : 'text-red-400'}`}>{avg}/10</span>
                    </div>
                    <ProgressBar value={avg} max={10} showPercent={false} size="sm" color={avg >= 7 ? 'sage' : 'gold'} />
                  </div>
                ) : null
              })}
            </div>
          </div>
        )}

        <div className="glass rounded-2xl p-6">
          <p className="text-sm font-semibold text-white mb-4">Hábitos consistentes</p>
          {trackerEntries.length === 0 ? (
            <p className="text-sm text-slate-500">Registrá en el tracker para ver tus hábitos.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {habits.map(h => (
                <div key={h.label} className="flex items-center gap-3 bg-white/3 rounded-xl p-3">
                  <span className="text-lg">{h.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-white">{h.count}</p>
                    <p className="text-xs text-slate-500">{h.label}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass rounded-2xl p-5 border border-indigo-500/10">
          <div className="flex items-start gap-3">
            <BarChart2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-300 italic leading-relaxed">"{message}"</p>
          </div>
        </div>
      </div>
    </div>
  )
}
