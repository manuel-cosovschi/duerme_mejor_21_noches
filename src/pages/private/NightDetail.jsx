import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, Clock, CheckCircle, Circle, Music, BookMarked, Check } from 'lucide-react'
import { nights } from '../../data/nights'
import { useProgress } from '../../hooks/useProgress'
import DisclaimerBox from '../../components/ui/DisclaimerBox'

export default function NightDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const night = nights.find(n => n.id === parseInt(id))
  const { isNightCompleted, isNightAvailable, completeNight } = useProgress()

  const [checked, setChecked] = useState({})
  const [marking, setMarking] = useState(false)
  const [done, setDone] = useState(false)

  if (!night) return (
    <div className="min-h-screen bg-[#0f1729] flex items-center justify-center">
      <div className="text-center">
        <p className="text-white text-lg mb-4">Noche no encontrada</p>
        <button onClick={() => navigate('/programa')} className="text-indigo-400 hover:text-indigo-300 text-sm">← Volver al programa</button>
      </div>
    </div>
  )

  const available = isNightAvailable(night.number)
  const completed = isNightCompleted(night.id) || done

  const toggleCheck = (i) => setChecked(prev => ({ ...prev, [i]: !prev[i] }))

  const handleComplete = async () => {
    setMarking(true)
    await new Promise(r => setTimeout(r, 600))
    completeNight(night.id)
    setDone(true)
    setMarking(false)
  }

  const moduleColors = { 1: 'text-indigo-400 bg-indigo-500/10', 2: 'text-sky-400 bg-sky-500/10', 3: 'text-purple-400 bg-purple-500/10', 4: 'text-emerald-400 bg-emerald-500/10', 5: 'text-amber-400 bg-amber-500/10' }

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/programa')} className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${moduleColors[night.module]}`}>Módulo {night.module}</span>
              <span className="text-xs text-slate-500">Noche {night.number} de 21</span>
            </div>
            <h1 className="text-xl font-bold text-white mt-1">{night.title}</h1>
          </div>
        </div>

        {!available && !completed && (
          <div className="glass rounded-2xl p-5 border border-amber-500/20 text-center">
            <p className="text-amber-300 font-medium mb-1">Noche bloqueada</p>
            <p className="text-sm text-slate-400">Completá la noche anterior para acceder a esta.</p>
          </div>
        )}

        {(available || completed) && (
          <>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{night.duration}</div>
              {completed && (
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle className="w-4 h-4" /> Completada
                </div>
              )}
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-indigo-400" />
                <p className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Objetivo</p>
              </div>
              <p className="text-slate-200 text-sm leading-relaxed">{night.objective}</p>
            </div>

            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-4">Microlección</p>
              <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">{night.lesson}</div>
            </div>

            <div className="glass rounded-2xl p-6 border border-emerald-500/20">
              <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-3">Acción de esta noche</p>
              <p className="text-slate-200 text-sm leading-relaxed">{night.action}</p>
            </div>

            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">Checklist</p>
              <div className="space-y-3">
                {night.checklist.map((item, i) => (
                  <button key={i} onClick={() => toggleCheck(i)} className="w-full flex items-center gap-3 text-left group">
                    {checked[i] ? <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" /> : <Circle className="w-5 h-5 text-slate-600 flex-shrink-0 group-hover:text-slate-400 transition-colors" />}
                    <span className={`text-sm transition-colors ${checked[i] ? 'text-slate-500 line-through' : 'text-slate-300'}`}>{item}</span>
                  </button>
                ))}
              </div>
            </div>

            {night.audioRecommended && (
              <div className="glass rounded-2xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <Music className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-slate-500 mb-0.5">Audio recomendado</p>
                  <p className="text-sm font-medium text-slate-200">{night.audioRecommended}</p>
                </div>
                <button onClick={() => navigate('/audios')} className="text-xs text-purple-400 hover:text-purple-300 border border-purple-500/30 rounded-lg px-3 py-1.5 transition-colors">
                  Escuchar
                </button>
              </div>
            )}

            {night.journalPrompt && (
              <div className="glass rounded-2xl p-6 border border-sky-500/20">
                <div className="flex items-center gap-2 mb-3">
                  <BookMarked className="w-4 h-4 text-sky-400" />
                  <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider">Prompt del diario</p>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed italic">"{night.journalPrompt}"</p>
                <button onClick={() => navigate('/diario')} className="mt-3 text-xs text-sky-400 hover:text-sky-300 transition-colors">
                  Abrir diario nocturno →
                </button>
              </div>
            )}

            {!completed ? (
              <button onClick={handleComplete} disabled={marking}
                className="w-full btn-gradient py-4 rounded-2xl text-white font-semibold shadow-lg shadow-indigo-900/40 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60">
                {marking ? 'Guardando...' : <><Check className="w-5 h-5" /> Marcar como completada</>}
              </button>
            ) : (
              <div className="w-full py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold text-center flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" /> Noche completada
              </div>
            )}

            <DisclaimerBox />
          </>
        )}
      </div>
    </div>
  )
}
