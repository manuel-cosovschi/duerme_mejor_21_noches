import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function DisclaimerBox({ className = '' }) {
  return (
    <div className={`flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 ${className}`}>
      <AlertCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-medium text-amber-300 mb-1">Aviso importante</p>
        <p className="text-xs text-amber-200/70 leading-relaxed">
          Este programa es un producto educativo sobre higiene del sueño. No es un servicio médico ni reemplaza el diagnóstico o tratamiento de trastornos del sueño. Si tienes sospechas de insomnio crónico, apnea del sueño u otras condiciones médicas, consulta a un profesional de la salud.
        </p>
      </div>
    </div>
  );
}
