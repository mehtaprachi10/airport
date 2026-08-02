import React from 'react';

export const MetricCard = ({ 
  title, 
  value, 
  subtext, 
  icon: Icon, 
  trend, 
  variant = 'default' 
}) => {
  // Color variants for mission-critical command center aesthetic
  const variantStyles = {
    default: 'bg-slate-900 border-slate-800 text-slate-100',
    primary: 'bg-slate-900 border-sky-800/60 text-sky-400',
    success: 'bg-slate-900 border-emerald-800/60 text-emerald-400',
    warning: 'bg-slate-900 border-amber-800/60 text-amber-400',
    danger: 'bg-slate-900 border-rose-800/60 text-rose-400',
  };

  const badgeStyles = {
    default: 'bg-slate-800 text-slate-300',
    primary: 'bg-sky-950 text-sky-300 border-sky-800',
    success: 'bg-emerald-950 text-emerald-300 border-emerald-800',
    warning: 'bg-amber-950 text-amber-300 border-amber-800',
    danger: 'bg-rose-950 text-rose-300 border-rose-800',
  };

  return (
    <div className={`p-4 rounded-xl border shadow-lg flex flex-col justify-between font-mono ${variantStyles[variant]}`}>
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold truncate">
          {title}
        </span>
        {Icon && (
          <div className={`p-2 rounded-lg border ${badgeStyles[variant]}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Main Metric Value */}
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight text-slate-100">
          {value !== undefined && value !== null ? value : 'N/A'}
        </span>
        {trend && (
          <span className={`text-xs font-semibold ${trend.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
            {trend}
          </span>
        )}
      </div>

      {/* Optional Subtext */}
      {subtext && (
        <div className="text-[11px] text-slate-500 mt-1 truncate">
          {subtext}
        </div>
      )}
    </div>
  );
};