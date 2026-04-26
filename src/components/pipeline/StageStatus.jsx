import DataPill from '../ui/DataPill';
export default function StageStatus({
  label,
  description,
  status,
  data,
  index,
}) {
  const STATUS_CONFIG = {
    idle: { icon: '○', color: 'text-text-tertiary', bg: '' },
    loading: {
      icon: '◌',
      color: 'text-amber-600',
      bg: 'bg-amber-50 border-amber-200',
    },
    done: {
      icon: '●',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50 border-emerald-200',
    },
    error: { icon: '✕', color: 'text-red-600', bg: 'bg-red-50 border-red-200' },
  };

  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.idle;

  return (
    <div
      className={`flex items-start gap-4 rounded-2xl border p-4 transition-all
      ${cfg.bg || 'border-indigo-100 bg-white/80'}`}
    >
      <span
        className={`text-lg mt-0.5 shrink-0 ${cfg.color} ${status === 'loading' ? 'animate-spin' : ''}`}
      >
        {cfg.icon}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-text-tertiary">
            Stage {index}
          </span>
          <span className="text-sm font-semibold text-text-primary">{label}</span>
        </div>
        <p className="text-xs text-text-secondary mt-0.5">{description}</p>
        {data && <DataPill data={data} />}
      </div>
    </div>
  );
}
