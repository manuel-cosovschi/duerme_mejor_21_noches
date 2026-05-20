import { Link } from 'react-router-dom'
import { Moon, Check, Star, BookOpen, BarChart2, BookMarked, Music, Package, Shield, Clock, Zap, ChevronDown, ArrowRight } from 'lucide-react'
import FAQSection from '../../components/sections/FAQSection'
import TestimonialCard from '../../components/cards/TestimonialCard'
import DisclaimerBox from '../../components/ui/DisclaimerBox'

const CHECKOUT_URL = 'https://pay.hotmart.com/LINK-DE-CHECKOUT'

const features = [
  { icon: BookOpen, title: 'Microlecciones simples', desc: 'Una lección corta cada noche, sin teoría interminable.', color: 'indigo' },
  { icon: Check, title: 'Checklist nocturna', desc: 'Una secuencia simple para señalizarle a tu cuerpo que es hora de dormir.', color: 'sage' },
  { icon: BookMarked, title: 'Diario de desconexión', desc: 'Prompts guiados para cerrar el día y bajar la carga mental.', color: 'sky' },
  { icon: BarChart2, title: 'Tracker de sueño', desc: 'Registrá y visualizá tus hábitos nocturnos.', color: 'gold' },
  { icon: Music, title: 'Audios guiados', desc: 'Respiración, escaneo corporal y protocolo SOS.', color: 'lavender' },
  { icon: Shield, title: 'Protocolo SOS', desc: 'Una secuencia clara para noches donde la mente no baja.', color: 'sage' },
]

const includes = [
  { icon: BookOpen, title: 'Programa de 21 noches', desc: 'Una guía diaria para construir tu rutina paso a paso.' },
  { icon: Zap, title: 'Dashboard privado', desc: 'Accedé a tu progreso, tareas y recursos desde una plataforma simple.' },
  { icon: BarChart2, title: 'Tracker de sueño', desc: 'Registrá horarios, calidad de sueño, energía y hábitos nocturnos.' },
  { icon: BookMarked, title: 'Diario nocturno', desc: 'Prompts guiados para cerrar el día y bajar la carga mental.' },
  { icon: Music, title: 'Audios guiados', desc: 'Respiración, escaneo corporal, desconexión y protocolo SOS.' },
  { icon: Package, title: 'Recursos descargables', desc: 'Workbook, checklist, tracker imprimible y guía rápida.' },
  { icon: Shield, title: 'Protocolo SOS', desc: 'Una secuencia simple para noches donde la mente no baja.' },
  { icon: Star, title: 'Plan de mantenimiento', desc: 'Una guía final para sostener tu rutina después de los 21 días.' },
]

const modules = [
  { n: 1, title: 'Por qué tu mente no desconecta', desc: 'Entendé los factores cotidianos que mantienen tu sistema activado por la noche.' },
  { n: 2, title: 'Tu ritual nocturno mínimo', desc: 'Diseñá una rutina simple, realista y repetible.' },
  { n: 3, title: 'Hábitos que sabotean tu descanso', desc: 'Identificá pantallas, horarios, estímulos y patrones que afectan tu noche.' },
  { n: 4, title: 'Diario del sueño y descarga mental', desc: 'Usá prompts guiados para cerrar el día con más claridad.' },
  { n: 5, title: 'Protocolo SOS y mantenimiento', desc: 'Creá tu plan para noches difíciles y para sostener el hábito.' },
]

const bonuses = [
  'Checklist nocturna imprimible', 'Tracker semanal de sueño',
  'Guía rápida: qué hacer cuando tu mente no para',
  'Plantilla Notion de rutina nocturna', 'Audio SOS para noches difíciles',
]

const testimonials = [
  { quote: 'Me ayudó a dejar de improvisar mi noche. Tener una rutina simple me hizo más constante.', name: 'Valentina R.', role: 'Diseñadora' },
  { quote: 'El tracker me mostró qué hábitos estaban afectando mi descanso. No lo hubiera visto sin los datos.', name: 'Martín S.', role: 'Desarrollador' },
  { quote: 'Me gustó que no fuera teoría larga, sino pasos concretos para hacer cada noche.', name: 'Laura M.', role: 'Docente' },
]

export default function Landing() {
  return (
    <div className="bg-[#0f1729] text-white overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-16" style={{ background: 'linear-gradient(135deg, #0f1729 0%, #1a1440 40%, #0f1729 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-2 text-xs text-indigo-300 mb-6">
            <Moon className="w-3.5 h-3.5" /> Programa digital de bienestar
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Dormí mejor en{' '}
            <span className="text-gradient">21 noches</span>{' '}
            sin depender de rutinas complicadas
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Un programa digital guiado para ayudarte a ordenar tu noche, desconectar la mente y construir hábitos de descanso más estables con microlecciones, tracker, diario nocturno y audios guiados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a href={CHECKOUT_URL} className="btn-gradient px-8 py-4 rounded-2xl text-lg font-semibold text-white shadow-xl shadow-indigo-900/50 hover:scale-[1.02] transition-all duration-200 inline-flex items-center justify-center gap-2">
              Acceder al programa <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#incluye" className="px-8 py-4 rounded-2xl border border-white/20 text-slate-300 font-medium hover:bg-white/5 transition-all duration-200 inline-flex items-center justify-center gap-2">
              Ver qué incluye <ChevronDown className="w-4 h-4" />
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {['Programa de 21 noches', 'Tracker interactivo', 'Audios guiados', 'Recursos descargables', 'Acceso inmediato'].map(b => (
              <div key={b} className="flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 border border-white/10 rounded-full px-3 py-1.5">
                <Check className="w-3 h-3 text-emerald-400" /> {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="py-20 px-4 bg-[#0a1020]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">¿Te acostás cansado, pero tu cabeza sigue encendida?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">Muchas personas no necesitan una rutina perfecta. Necesitan un sistema simple, repetible y realista para bajar revoluciones antes de dormir.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Te cuesta dejar el celular antes de dormir.',
              'Llegás agotado, pero no podés desconectar.',
              'Tenés horarios desordenados y difíciles de sostener.',
              'Te levantás con sensación de no haber descansado bien.',
              'Probaste consejos sueltos, pero nunca tuviste un plan claro.',
              'Sentís que tu noche empieza mal porque tu día termina sin cierre.',
              'Querés dormir mejor, pero no sabés por dónde empezar.',
            ].map(pain => (
              <div key={pain} className="flex items-start gap-3 glass rounded-xl p-4">
                <span className="text-slate-500 text-lg mt-0.5 flex-shrink-0">—</span>
                <p className="text-slate-300 text-sm leading-relaxed">{pain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUCIÓN */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Un sistema guiado para ordenar tus noches</h2>
            <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">El programa combina hábitos simples, reflexión guiada y seguimiento personal para ayudarte a construir una rutina nocturna más estable durante 21 noches.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(f => {
              const Icon = f.icon
              const colors = { indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20', sage: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', sky: 'bg-sky-500/10 text-sky-400 border-sky-500/20', gold: 'bg-amber-500/10 text-amber-400 border-amber-500/20', lavender: 'bg-purple-500/10 text-purple-400 border-purple-500/20' }
              return (
                <div key={f.title} className="glass rounded-2xl p-5 hover:bg-white/5 transition-all duration-200">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-3 ${colors[f.color]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-2">{f.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* QUÉ INCLUYE */}
      <section id="incluye" className="py-20 px-4 bg-[#0a1020]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Todo lo que incluye el programa</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {includes.map(item => {
              const Icon = item.icon
              return (
                <div key={item.title} className="glass rounded-2xl p-5 hover:bg-white/5 transition-all duration-200">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 text-indigo-400" />
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-1.5">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Cómo funciona</h2>
          </div>
          <div className="space-y-4">
            {[
              { n: 1, t: 'Entrás a la plataforma', d: 'Acceso inmediato desde tu celular o computadora.' },
              { n: 2, t: 'Mirás la microlección del día', d: 'Contenido corto, claro y accionable. Sin teoría interminable.' },
              { n: 3, t: 'Completás tu checklist nocturna', d: 'Una secuencia simple de cierre para tu noche.' },
              { n: 4, t: 'Registrás tu sueño y tus hábitos', d: 'El tracker captura los datos que necesitás para mejorar.' },
              { n: 5, t: 'Revisás tu progreso y ajustás', d: 'Cada semana vas viendo patrones y refinando tu rutina.' },
            ].map(step => (
              <div key={step.n} className="flex items-start gap-4 glass rounded-2xl p-5">
                <div className="w-9 h-9 rounded-full btn-gradient flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-900/40 text-sm font-bold text-white">{step.n}</div>
                <div>
                  <p className="font-semibold text-white text-sm mb-1">{step.t}</p>
                  <p className="text-sm text-slate-400">{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARA QUIÉN ES / NO ES */}
      <section className="py-20 px-4 bg-[#0a1020]">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Este programa es para vos si…</h2>
            <div className="space-y-3">
              {['Querés mejorar tu rutina nocturna.', 'Te cuesta desconectar después de un día largo.', 'Sentís que necesitás estructura para dormir mejor.', 'Querés un sistema simple y repetible.', 'Buscás herramientas prácticas, no teoría interminable.', 'Preferís algo corto, claro y accionable.'].map(b => (
                <div key={b} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                  <p className="text-sm text-slate-300">{b}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">No es para vos si…</h2>
            <div className="space-y-3">
              {['Buscás una solución médica.', 'Querés una promesa milagrosa.', 'No estás dispuesto a dedicar 10 minutos por noche.', 'Querés resultados sin cambiar ningún hábito.', 'Tenés síntomas severos y necesitás acompañamiento profesional.'].map(b => (
                <div key={b} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs font-bold">✕</span>
                  </div>
                  <p className="text-sm text-slate-400">{b}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
              <p className="text-xs text-amber-300/80 leading-relaxed">Si tenés insomnio persistente, ansiedad severa u otra condición de salud, consultá con un profesional.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MÓDULOS */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Los 5 módulos del programa</h2>
          </div>
          <div className="space-y-4">
            {modules.map(m => (
              <div key={m.n} className="glass rounded-2xl p-5 flex items-start gap-4 hover:bg-white/5 transition-all duration-200">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-indigo-400">M{m.n}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{m.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRECIO */}
      <section className="py-20 px-4 bg-[#0a1020]">
        <div className="max-w-lg mx-auto">
          <div className="relative glass rounded-3xl p-8 border border-indigo-500/20 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-purple-600/5 pointer-events-none" />
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 text-xs text-indigo-300 mb-4">
                <Star className="w-3 h-3" /> Acceso completo
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Duerme Mejor en 21 Noches</h2>
              <p className="text-slate-400 text-sm mb-6">Acceso completo al programa digital guiado.</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">USD 29</span>
              </div>
              <div className="text-left space-y-2 mb-8">
                {['Plataforma privada', 'Programa de 21 noches', 'Tracker interactivo', 'Diario nocturno', 'Audios guiados', 'Workbook descargable', 'Checklist nocturna', 'Checklist de mañana', 'Protocolo SOS', 'Actualizaciones futuras del material'].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span className="text-sm text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
              <a href={CHECKOUT_URL} className="block w-full btn-gradient py-4 rounded-2xl text-white font-bold text-lg shadow-xl shadow-indigo-900/50 hover:scale-[1.02] transition-all duration-200 mb-3">
                Acceder ahora
              </a>
              <p className="text-xs text-slate-500">Pago seguro mediante Hotmart.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BONOS */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-2">Bonos incluidos</h2>
            <p className="text-slate-400 text-sm">Recursos adicionales para complementar el programa.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bonuses.map((b, i) => (
              <div key={b} className="glass rounded-xl p-4 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <Star className="w-3 h-3 text-amber-400" />
                </div>
                <p className="text-sm text-slate-300 leading-tight">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-16 px-4 bg-[#0a1020]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-2">Lo que dicen quienes lo usaron</h2>
            <p className="text-xs text-slate-600 italic">* Testimonios de ejemplo. A reemplazar con reales.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testimonials.map(t => <TestimonialCard key={t.name} {...t} />)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Preguntas frecuentes</h2>
          </div>
          <FAQSection />
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 px-4" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <Moon className="w-10 h-10 text-indigo-300 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Empezá esta noche con una rutina simple</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">No necesitás cambiar toda tu vida. Necesitás una primera noche ordenada.</p>
          <a href={CHECKOUT_URL} className="inline-flex items-center gap-2 btn-gradient px-8 py-4 rounded-2xl text-white font-semibold text-lg shadow-xl shadow-indigo-900/50 hover:scale-[1.02] transition-all duration-200 mb-4">
            Acceder al programa <ArrowRight className="w-5 h-5" />
          </a>
          <p className="text-xs text-slate-400 mt-3">Pago seguro mediante Hotmart. USD 29 · Acceso inmediato.</p>
        </div>
      </section>

      <DisclaimerBox className="mx-4 mb-4 max-w-3xl lg:mx-auto" />
    </div>
  )
}
