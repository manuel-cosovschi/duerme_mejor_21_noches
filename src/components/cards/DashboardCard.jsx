export default function DashboardCard({ title, value, subtitle, icon: Icon, color = 'indigo', onClick, className = '' }) {
  const colors = {
    indigo: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/20' },
    sage: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
    gold: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
    sky: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/20' },
    purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  }
  const c = colors[color] || colors.indigo

  return (
    <div
      onClick={onClick}
      className={`glass rounded-2xl p-5 border ${c.border} ${onClick ? 'cursor-pointer hover:bg-white/5 hover:scale-[1.02] active:scale-[0.98]' : ''} transition-all duration-200 ${className}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-400 mb-1">{title}</p>
          <p className={`text-2xl font-bold ${c.text}`}>{value}</p>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`w-9 h-9 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
            <Icon className={`w-4.5 h-4.5 ${c.text}`} style={{ width: '18px', height: '18px' }} />
          </div>
        )}
      </div>
    </div>
  )
}
