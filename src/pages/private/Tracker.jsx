import { useState } from 'react'
import { BarChart2, Calendar, Zap, Moon } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import TrackerForm from '../../components/forms/TrackerForm'

function QualityBar({ value, max = 10 }) {
  const pct = (value / max) * 100
  const color = value >= 7 ? 'bg-emerald-500' : value >= 5 ? 'bg-amber-500' : 'bg-red-500'
  return (
    <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export default function Tracker() {
  const { trackerEntries, saveTrackerEntry, streak, avgSleepQuality, avgEnergy } = useProgress()
  const [tab, setTab] = useState('form')

  const recentEntries = trackerEntries.slice(0, 14)

  const formatDate = (iso) => {
    const d = new Date(iso)
    return d.toLocaleDateString('es-AR', { day: 'numeric', month: 'short', weekday: 'short' })
  }

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Tracker de Sueño</h1>
          <p className="text-slate-400 text-sm">Registrá cada noche para entender tus patrones de descanso.</p>
        </div>

        {trackerEntries.length > 0 && (
          <div className="grid grid-cols-3 gap-4">
            <div className="glass rounded-2xl p-4 text-center">
              <BarChart2 className="w-5 h-5 text-indigo-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{avgSleepQuality > 0 ? avgSleepQuality : '—'}</p>
              <p className="text-xs text-slate-500 mt-1">Calidad promedio</p>
            </div>
            <div className="glass rounded-2xl p-4 text-center">
              <Zap className="w-5 h-5 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{avgEnergy > 0 ? avgEnergy : '—'}</p>
              <p className="text-xs text-slate-500 mt-1">Energía promedio</p>
            </div>
            <div className="glass rounded-2xl p-4 text-center">
              <Moon className="w-5 h-5 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{streak}</p>
              <p className="text-xs text-slate-500 mt-1">Racha actual</p>
            </div>
          </div>
        )}

        <div className="flex gap-2 glass rounded-xl p-1">
          {[['form', 'Registrar'], ['history', 'Historial']].map(([t, l]) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${tab === t ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-500 hover:text-slate-300'}`}>
              {l}
            </button>
          ))}
        </div>

        {tab === 'form' && (
          <div className="glass rounded-2xl p-6">
            <p className="text-sm font-semibold text-white mb-5">Registro de hoy</p>
            <TrackerForm onSave={saveTrackerEntry} />
          </div>
        )}

        {tab === 'history' && (
          <div className="space-y-3">
            {recentEntries.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center">
                <Calendar className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-400 text-sm">Todavía no tenés registros.</p>
                <button onClick={() => setTab('form')} className="text-indigo-400 text-sm mt-2 hover:text-indigo-300">Hacer el primer registro →</button>
              </div>
            ) : (
              recentEntries.map(entry => (
                <div key={entry.id} className="glass rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <p className="text-sm font-medium text-white">{formatDate(entry.date)}</p>
                    <div className="flex gap-3 text-xs">
                      <span className={entry.sleepQuality >= 7 ? 'text-emerald-400' : entry.sleepQuality >= 5 ? 'text-amber-400' : 'text-red-400'}>
                        Sueño: {entry.sleepQuality}/10
                      </span>
                      <span className={entry.morningEnergy >= 7 ? 'text-emerald-400' : entry.morningEnergy >= 5 ? 'text-amber-400' : 'text-red-400'}>
                        Energía: {entry.morningEnergy}/10
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div><p className="text-xs text-slate-500 mb-1">Calidad del sueño</p><QualityBar value={entry.sleepQuality} /></div>
                    <div><p className="text-xs text-slate-500 mb-1">Energía al despertar</p><QualityBar value={entry.morningEnergy} /></div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {entry.screens && <span className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 rounded-full px-2 py-0.5">Pantallas</span>}
                    {entry.caffeine && <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full px-2 py-0.5">Cafeína tarde</span>}
                    {entry.lateExercise && <span className="text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-full px-2 py-0.5">Ejercicio tarde</span>}
                    {entry.usedAudio && <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full px-2 py-0.5">Audio usado</span>}
                  </div>
                  {entry.notes && <p className="text-xs text-slate-500 mt-2 italic">"{entry.notes}"</p>}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
