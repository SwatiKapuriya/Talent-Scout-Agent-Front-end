const STATUS_CONFIG = {
  draft: { label: 'Draft', bg: 'bg-indigo-50', text: 'text-indigo-700' },
  parsed: { label: 'Parsed', bg: 'bg-sky-50', text: 'text-sky-700' },
  running: { label: 'Running', bg: 'bg-amber-50', text: 'text-amber-700' },
  complete: { label: 'Complete', bg: 'bg-emerald-50', text: 'text-emerald-700' },
  error: { label: 'Error', bg: 'bg-rose-50', text: 'text-rose-700' },
};

export default function StatusPill({ status }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.draft;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${cfg.bg} ${cfg.text}`}
    >
      {status === 'running' && (
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
      )}
      {cfg.label}
    </span>
  );
}
