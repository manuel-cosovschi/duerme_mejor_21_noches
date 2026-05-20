import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Lock, Clock, ChevronRight, Moon } from 'lucide-react';

export default function NightCard({ night, isCompleted, isAvailable, className = '' }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (isAvailable || isCompleted) {
      navigate(`/noche/${night.id}`);
    }
  };

  const moduleColors = {
    1: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    2: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    3: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    4: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    5: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  };

  const isLocked = !isAvailable && !isCompleted;

  return (
    <div
      onClick={handleClick}
      className={`relative glass rounded-2xl p-5 transition-all duration-300 ${
        isLocked
          ? 'opacity-60 cursor-not-allowed'
          : 'cursor-pointer hover:bg-white/10 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-900/20'
      } ${isCompleted ? 'border border-emerald-500/30 bg-emerald-500/5' : ''} ${className}`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-400'
              : isLocked
              ? 'bg-white/5 text-slate-600'
              : 'bg-indigo-500/20 text-indigo-400'
          }`}
        >
          {isCompleted ? (
            <CheckCircle className="w-6 h-6" />
          ) : isLocked ? (
            <Lock className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-slate-500 font-medium">Noche {night.number}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${moduleColors[night.module] || moduleColors[1]}`}>
              Módulo {night.module}
            </span>
          </div>
          <h3 className={`font-semibold mb-1 truncate ${isLocked ? 'text-slate-500' : 'text-white'}`}>
            {night.title}
          </h3>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              {night.duration}
            </span>
            {isCompleted && (
              <span className="text-xs text-emerald-400 font-medium">Completada</span>
            )}
            {isAvailable && !isCompleted && (
              <span className="text-xs text-indigo-400 font-medium">Disponible</span>
            )}
          </div>
        </div>

        {!isLocked && (
          <ChevronRight className="w-5 h-5 text-slate-500 shrink-0 mt-1" />
        )}
      </div>
    </div>
  );
}
