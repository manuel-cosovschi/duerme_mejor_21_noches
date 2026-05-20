import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: '¿Esto cura el insomnio?', a: 'No. Este programa es educativo y de bienestar. Está diseñado para ayudarte a construir hábitos de descanso y una rutina nocturna más estable. Si tenés insomnio persistente u otros síntomas importantes, consultá con un profesional de la salud.' },
  { q: '¿Cuánto tiempo necesito por noche?', a: 'Entre 10 y 15 minutos por noche es suficiente para completar la microlección, el tracker y el diario. Los audios son opcionales y van de 5 a 20 minutos.' },
  { q: '¿Tengo que hacerlo perfecto?', a: 'No. El objetivo es construir consistencia, no perfección. Si te salteás una noche, continuás desde donde dejaste. El hábito se construye en el tiempo, no en cada noche individual.' },
  { q: '¿Incluye audios guiados?', a: 'Sí. Incluye audios para respiración, escaneo corporal, desconexión mental y un protocolo SOS para noches difíciles. Los audios son simulados en la plataforma demo y serán reales en la versión final.' },
  { q: '¿Puedo hacerlo desde el celular?', a: 'Sí. La plataforma está diseñada para funcionar bien desde celular, con una interfaz mobile-first pensada para usarse en la cama.' },
  { q: '¿Cuándo veo resultados?', a: 'Cada persona es diferente. El objetivo del programa es darte estructura y herramientas durante 21 noches. Muchas personas notan cambios en la primera semana; otras necesitan más tiempo.' },
  { q: '¿Es terapia o reemplaza atención médica?', a: 'No. Es un producto educativo de bienestar y hábitos. No reemplaza ningún tipo de tratamiento, terapia o acompañamiento profesional.' },
  { q: '¿Qué pasa después de comprar?', a: 'Recibís acceso a la plataforma digital y podés empezar con la Noche 1 de inmediato. El acceso es permanente y podés repetir el programa cuando quieras.' },
]

export default function FAQSection() {
  const [open, setOpen] = useState(null)

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={i} className={`rounded-2xl border transition-all duration-200 overflow-hidden ${open === i ? 'border-indigo-500/30 bg-indigo-500/5' : 'border-white/10 bg-white/3 hover:border-white/20'}`}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left"
          >
            <span className="font-medium text-white text-sm pr-4">{faq.q}</span>
            <ChevronDown className={`w-4 h-4 text-indigo-400 flex-shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`} />
          </button>
          {open === i && (
            <div className="px-6 pb-4">
              <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
