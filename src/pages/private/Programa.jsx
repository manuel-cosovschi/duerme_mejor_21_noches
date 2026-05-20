import { nights, modules } from '../../data/nights'
import { useProgress } from '../../hooks/useProgress'
import NightCard from '../../components/cards/NightCard'
import ProgressBar from '../../components/ui/ProgressBar'

export default function Programa() {
  const { completedCount, isNightCompleted, isNightAvailable } = useProgress()

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Programa de 21 Noches</h1>
          <p className="text-slate-400 text-sm">Una guía nocturna para construir tu rutina de descanso paso a paso.</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm text-white font-medium">Tu progreso</p>
            <span className="text-sm text-indigo-300 font-semibold">{completedCount}/21 noches</span>
          </div>
          <ProgressBar value={completedCount} max={21} />
        </div>

        {modules.map(mod => {
          const moduleNights = nights.filter(n => mod.nights.includes(n.id))
          return (
            <div key={mod.id}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-indigo-400">M{mod.id}</span>
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">{mod.title}</h2>
                  <p className="text-xs text-slate-500">{mod.desc || `Noches ${mod.nights[0]} – ${mod.nights[mod.nights.length - 1]}`}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {moduleNights.map(night => {
                  const status = isNightCompleted(night.id) ? 'completed' : isNightAvailable(night.number) ? 'available' : 'locked'
                  return <NightCard key={night.id} night={night} isCompleted={isNightCompleted(night.id)} isAvailable={isNightAvailable(night.number)} />
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
