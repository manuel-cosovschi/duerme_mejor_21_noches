import { useState } from 'react'
import { resources, resourceCategories } from '../../data/resources'
import ResourceCard from '../../components/cards/ResourceCard'

export default function Recursos() {
  const [category, setCategory] = useState('Todos')
  const filtered = category === 'Todos' ? resources : resources.filter(r => r.category === category)

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Recursos Descargables</h1>
          <p className="text-slate-400 text-sm">Materiales complementarios para usar durante y después del programa.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {resourceCategories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${category === cat ? 'bg-indigo-500/20 border border-indigo-500/40 text-indigo-300' : 'bg-white/5 border border-white/10 text-slate-400 hover:text-slate-300'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(resource => <ResourceCard key={resource.id} resource={resource} />)}
        </div>
      </div>
    </div>
  )
}
