import { useState } from 'react'
import { Play, Pause, Wind, Brain, CloudRain, Moon, Waves } from 'lucide-react'

const iconMap = { Wind, Brain, CloudRain, Moon, Waves }

const categoryColors = {
  'Respiración': 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  'Meditación': 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  'Sonidos': 'bg-teal-500/10 text-teal-300 border-teal-500/20',
  'Cuerpo': 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
}

export default function AudioCard({ audio }) {
  const [playing, setPlaying] = useState(false)
  const Icon = iconMap[audio.icon] || Moon

  return (
    <div className="glass rounded-2xl p-5 hover:bg-white/5 transition-all duration-300 group">
      <div className="flex items-start gap-4">
        <button
          onClick={() => setPlaying(!playing)}
          className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg ${playing ? 'bg-indigo-500 shadow-indigo-500/40 scale-110' : 'bg-indigo-500/20 hover:bg-indigo-500/40 group-hover:scale-105'}`}
        >
          {playing ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-indigo-300 ml-0.5" />}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-white text-sm leading-tight">{audio.title}</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${categoryColors[audio.category] || categoryColors['Meditación']}`}>
              {audio.category}
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-2">{audio.description}</p>
          <div className="flex items-center gap-3">
            <Icon className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-500">{audio.duration}</span>
            {playing && (
              <div className="flex items-center gap-0.5 ml-1">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-0.5 bg-indigo-400 rounded-full animate-pulse" style={{ height: `${8 + i * 4}px`, animationDelay: `${i * 0.15}s` }} />
                ))}
                <span className="text-xs text-indigo-400 ml-1">Reproduciendo...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
