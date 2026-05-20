import React from 'react';

export default function FeatureCard({ icon: Icon, title, description, color = 'indigo', className = '' }) {
  const colors = {
    indigo: 'from-indigo-500/20 to-purple-500/20 border-indigo-500/20 text-indigo-400',
    sage: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/20 text-emerald-400',
    gold: 'from-yellow-500/20 to-amber-500/20 border-yellow-500/20 text-yellow-400',
    lavender: 'from-purple-500/20 to-pink-500/20 border-purple-500/20 text-purple-400',
    sky: 'from-sky-500/20 to-blue-500/20 border-sky-500/20 text-sky-400',
  };

  const iconColors = {
    indigo: 'bg-indigo-500/10 text-indigo-400',
    sage: 'bg-emerald-500/10 text-emerald-400',
    gold: 'bg-yellow-500/10 text-yellow-400',
    lavender: 'bg-purple-500/10 text-purple-400',
    sky: 'bg-sky-500/10 text-sky-400',
  };

  return (
    <div
      className={`glass rounded-2xl p-6 bg-gradient-to-br ${colors[color] || colors.indigo} hover:scale-[1.02] transition-transform duration-300 ${className}`}
    >
      {Icon && (
        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${iconColors[color] || iconColors.indigo}`}>
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
