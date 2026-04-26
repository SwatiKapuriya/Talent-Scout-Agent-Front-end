/**
 * Renders a skill pill.
 * variant: "default" | "gap" | "strength"
 */
export default function SkillTag({ label, variant = 'default' }) {
  const styles = {
    default: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    gap: 'bg-rose-50 text-rose-700 border-rose-200',
    strength: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-mono
        ${styles[variant] ?? styles.default}`}
    >
      {label}
    </span>
  );
}
