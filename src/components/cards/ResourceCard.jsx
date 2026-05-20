import { Download, ExternalLink, FileText, Table } from 'lucide-react'

const typeIcons = { pdf: FileText, sheets: Table, link: ExternalLink }
const typeColors = {
  pdf: 'bg-red-500/10 text-red-400 border-red-500/20',
  sheets: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  link: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
}
const catColors = {
  'Seguimiento': 'text-indigo-400', 'Educación': 'text-purple-400',
  'Rutina': 'text-emerald-400', 'Diario': 'text-sky-400',
  'Ambiente': 'text-teal-400', 'Técnicas': 'text-amber-400',
}

export default function ResourceCard({ resource }) {
  const Icon = typeIcons[resource.type] || FileText
  const isLink = resource.type === 'link' || resource.type === 'sheets'

  return (
    <div className="glass rounded-2xl p-5 hover:bg-white/5 transition-all duration-300 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${typeColors[resource.type] || typeColors.pdf}`}>
            <Icon className="w-4 h-4" />
          </div>
          <span className={`text-xs font-semibold ${catColors[resource.category] || 'text-slate-400'}`}>{resource.category}</span>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full border ${typeColors[resource.type] || typeColors.pdf}`}>{resource.format}</span>
      </div>
      <div>
        <h3 className="font-semibold text-white text-sm mb-1">{resource.title}</h3>
        <p className="text-xs text-slate-400 leading-relaxed">{resource.description}</p>
        {resource.pages && <p className="text-xs text-slate-600 mt-1">{resource.pages}</p>}
      </div>
      <a
        href={resource.downloadUrl}
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-300 text-sm font-medium transition-all duration-200 hover:text-indigo-200 mt-auto"
      >
        {isLink ? <ExternalLink className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
        {isLink ? 'Abrir plantilla' : 'Descargar'}
      </a>
    </div>
  )
}
