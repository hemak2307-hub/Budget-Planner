import React from 'react';

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  badge,
  badgeType = 'neutral',
  accentColor = 'lavender',
  trend,
  className = '',
  onClick,
}) {
  const accentClasses = {
    lavender: 'border-l-4 border-l-lavender-500 dark:border-l-lavender-400',
    emerald: 'border-l-4 border-l-emerald-500 dark:border-l-emerald-400',
    amber: 'border-l-4 border-l-amber-500 dark:border-l-amber-400',
    rose: 'border-l-4 border-l-rose-500 dark:border-l-rose-400',
    navy: 'border-l-4 border-l-navy-600 dark:border-l-navy-400',
  };

  const badgeColors = {
    positive: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
    negative: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/20',
    warning: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20',
    neutral: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20',
    lavender: 'bg-lavender-500/15 text-lavender-600 dark:text-lavender-400 border border-lavender-500/20',
  };

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 ${
        accentClasses[accentColor] || ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
          {title}
        </span>
        {Icon && (
          <div className="p-2.5 rounded-xl bg-cream-100 dark:bg-navy-800 text-slate-700 dark:text-slate-200">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 dark:text-cream-50 font-display tracking-tight">
          {value}
        </h3>
        {trend && (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {trend}
          </span>
        )}
      </div>

      {(subtitle || badge) && (
        <div className="mt-3 flex items-center justify-between text-xs">
          {subtitle && (
            <span className="text-slate-500 dark:text-slate-400 line-clamp-1">
              {subtitle}
            </span>
          )}
          {badge && (
            <span className={`px-2 py-0.5 rounded-full font-medium ${badgeColors[badgeType] || badgeColors.neutral}`}>
              {badge}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
