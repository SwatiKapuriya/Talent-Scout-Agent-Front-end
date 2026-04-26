const TIER_CONFIG = {
  tier1: { label: 'Priority', bg: '#DCFCE7', text: '#166534' },
  tier2: { label: 'Warm', bg: '#FEF3C7', text: '#92400E' },
  tier3: { label: 'Passive', bg: '#E0E7FF', text: '#3730A3' },
  archive: { label: 'Archive', bg: '#FEE2E2', text: '#9F1239' },
};

export default function TierBadge({ tier }) {
  const config = TIER_CONFIG[tier] ?? TIER_CONFIG.archive;
  return (
    <span
      className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold"
      style={{ background: config.bg, color: config.text }}
    >
      {config.label}
    </span>
  );
}
