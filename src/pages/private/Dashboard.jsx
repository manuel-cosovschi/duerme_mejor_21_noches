import { Link } from 'react-router-dom'
import { Moon, BookOpen, BarChart2, BookMarked, Music, Package, TrendingUp, CheckCircle, Circle } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useProgress } from '../../hooks/useProgress'
import { nights } from '../../data/nights'
import DashboardCard from '../../components/cards/DashboardCard'
import ProgressBar from '../../components/ui/ProgressBar'

const quickLinks = [
  { to: '/programa', icon: BookOpen, label: 'Programa', color: 'text-indigo-400' },
  { to: '/tracker', icon: BarChart2, label: 'Tracker', color: 'text-sky-400' },
  { to: '/diario', icon: BookMarked, label: 'Diario', color: 'text-purple-400' },
  { to: '/audios', icon: Music, label: 'Audios', color: 'text-emerald-400' },
  { to: '/recursos', icon: Package, label: 'Recursos', color: 'text-amber-400' },
  { to: '/progreso', icon: TrendingUp, label: 'Progreso', color: 'text-rose-400' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const { completedCount, streak, avgSleepQuality, progressPercent, isNightCompleted, isNightAvailable } = useProgress()

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Buenos días' : hour < 20 ? 'Buenas tardes' : 'Buenas noches'

  const currentNightId = completedCount + 1 > 21 ? 21 : completedCount + 1
  const currentNight = nights[currentNightId - 1]

  const tasksDone = isNightCompleted(currentNightId)

  const checklist = [
    { label: 'Ver microlección', done: tasksDone },
    { label: 'Completar diario nocturno', done: tasksDone },
    { label: 'Escuchar audio recomendado', done: false },
    { label: 'Registrar en el tracker', done: tasksDone },
  ]

  return (
    <div className="min-h-screen bg-[#0f1729] px-4 py-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Moon className="w-5 h-5 text-indigo-400" />
            <p className="text-slate-400 text-sm">{greeting}</p>
          </div>
          <h1 className="text-2xl font-bold text-white">
            {user?.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : 'Bienvenido'}
          </h1>
        </div>

        {/* Progress bar */}
        <div className="glass rounded-2xl p-5">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm font-medium text-white">Progreso del programa</p>
            <span className="text-sm text-indigo-300 font-semibold">Noche {completedCount}/21</span>
          </div>
          <ProgressBar value={completedCount} max={21} showPercent />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <DashboardCard title="Día actual" value={`${currentNightId}/21`} icon={BookOpen} color="indigo" />
          <DashboardCard title="Racha actual" value={`${streak} noche${streak !== 1 ? 's' : ''}`} icon={TrendingUp} color="gold" />
          <DashboardCard title="Noches completadas" value={completedCount} icon={CheckCircle} color="sage" />
          <DashboardCard title="Calidad promedio" value={avgSleepQuality > 0 ? `${avgSleepQuality}/10` : '—'} icon={Moon} color="purple" />
        </div>

        {/* Tonight's task */}
        <div className="glass rounded-2xl p-6 border border-indigo-500/20">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <p className="text-xs text-indigo-300 font-semibold mb-1">NOCHE {currentNightId} DE 21</p>
              <h2 className="text-xl font-bold text-white">{currentNight?.title}</h2>
              <p className="text-sm text-slate-400 mt-1">{currentNight?.objective}</p>
            </div>
            {tasksDone && (
              <div className="flex-shrink-0 flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs text-emerald-300">Completada</span>
              </div>
            )}
          </div>

          <div className="space-y-2 mb-5">
            {checklist.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                {item.done ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-600" />}
                <span className={`text-sm ${item.done ? 'text-slate-500 line-through' : 'text-slate-300'}`}>{item.label}</span>
              </div>
            ))}
          </div>

          <Link to={`/noche/${currentNightId}`}
            className="inline-flex items-center gap-2 btn-gradient px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 hover:scale-[1.01] transition-all duration-200">
            {tasksDone ? 'Revisar noche' : 'Comenzar noche de hoy'}
            <BookOpen className="w-4 h-4" />
          </Link>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-sm font-medium text-slate-400 mb-3">Accesos rápidos</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {quickLinks.map(({ to, icon: Icon, label, color }) => (
              <Link key={to} to={to} className="glass rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/8 transition-all duration-200 hover:scale-[1.03]">
                <Icon className={`w-5 h-5 ${color}`} />
                <span className="text-xs text-slate-400">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
