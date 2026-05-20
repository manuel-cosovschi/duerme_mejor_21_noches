import { useState } from 'react'
import { Music } from 'lucide-react'
import { audios, audioCategories } from '../../data/audios'
import AudioCard from '../../components/cards/AudioCard'

export default function Audios() {
  const [category, setCategory] = useState('Todos')
  const filtered = category === 'Todos' ? audios : audios.filter(a => a.category === category)

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Audios Guiados</h1>
          <p className="text-slate-400 text-sm">Respiración, meditación y herramientas para bajar revoluciones antes de dormir.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {audioCategories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${category === cat ? 'bg-indigo-500/20 border border-indigo-500/40 text-indigo-300' : 'bg-white/5 border border-white/10 text-slate-400 hover:text-slate-300'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map(audio => <AudioCard key={audio.id} audio={audio} />)}
        </div>

        <div className="glass rounded-2xl p-5 border border-amber-500/20">
          <div className="flex items-start gap-3">
            <Music className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-200/70 leading-relaxed">
              Los audios son simulados en la versión demo. En la versión completa del programa incluyen grabaciones reales de cada práctica guiada.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
