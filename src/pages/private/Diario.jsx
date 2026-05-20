import { useState } from 'react'
import { BookMarked, Calendar, ChevronDown } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import JournalForm from '../../components/forms/JournalForm'

const prompts = ['¿Qué cosas quedaron dando vueltas en tu cabeza hoy?', '¿Qué podés dejar para mañana?', '¿Qué salió bien hoy?', '¿Qué necesitás soltar antes de dormir?', 'Una intención simple para mañana.']

export default function Diario() {
  const { journalEntries, saveJournalEntry } = useProgress()
  const [tab, setTab] = useState('write')
  const [expandedEntry, setExpandedEntry] = useState(null)

  const formatDate = (iso) => new Date(iso).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Diario de Desconexión</h1>
          <p className="text-slate-400 text-sm">Un espacio para cerrar el día y bajar la carga mental antes de dormir.</p>
        </div>

        <div className="flex gap-2 glass rounded-xl p-1">
          {[['write', 'Escribir'], ['history', `Historial (${journalEntries.length})`]].map(([t, l]) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${tab === t ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-500 hover:text-slate-300'}`}>
              {l}
            </button>
          ))}
        </div>

        {tab === 'write' && (
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <BookMarked className="w-5 h-5 text-sky-400" />
              <p className="text-sm font-semibold text-white">Entrada de esta noche</p>
            </div>
            <JournalForm onSave={saveJournalEntry} />
          </div>
        )}

        {tab === 'history' && (
          <div className="space-y-3">
            {journalEntries.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center">
                <Calendar className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-400 text-sm">Todavía no tenés entradas de diario.</p>
                <button onClick={() => setTab('write')} className="text-sky-400 text-sm mt-2 hover:text-sky-300">Escribir la primera entrada →</button>
              </div>
            ) : (
              journalEntries.map((entry, i) => (
                <div key={entry.id} className="glass rounded-2xl overflow-hidden">
                  <button onClick={() => setExpandedEntry(expandedEntry === i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left">
                    <div>
                      <p className="text-sm font-medium text-white capitalize">{formatDate(entry.date)}</p>
                      <p className="text-xs text-slate-500">{Object.values(entry.answers).filter(v => v.trim()).length}/5 prompts respondidos</p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${expandedEntry === i ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedEntry === i && (
                    <div className="px-5 pb-5 space-y-3 border-t border-white/5 pt-4">
                      {Object.entries(entry.answers).map(([key, val], j) => val.trim() && (
                        <div key={key}>
                          <p className="text-xs text-slate-500 mb-1">{prompts[j]}</p>
                          <p className="text-sm text-slate-300 leading-relaxed">{val}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
