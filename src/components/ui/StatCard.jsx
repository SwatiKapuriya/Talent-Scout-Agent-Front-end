export default function StatCard({ label, value, accent }) {
  const accentClass =
    accent === 'teal'
      ? 'text-emerald-600'
      : accent === 'amber'
        ? 'text-amber-500'
        : accent === 'red'
          ? 'text-rose-500'
          : 'text-text-primary';

  return (
    <div className="glass-card p-6">
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-secondary">
        {label}
      </p>
      <p className={`font-display text-3xl font-semibold ${accentClass}`}>
        {value ?? 0}
      </p>
    </div>
  );
}
