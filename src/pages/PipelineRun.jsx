import { useParams } from 'react-router-dom';
import { usePipelineStore } from '../store/usePipelineStore';
import { usePipelineSSE } from '../hooks/usePipelineSSE';
import StageStatus from '../components/pipeline/StageStatus';
import PageWrapper from '../components/layout/PageWrapper';

const STAGE_DEFS = [
  {
    key: 'parsing',
    label: 'Parsing JD',
    description: 'Extracting skills, seniority, deal-breakers',
  },
  {
    key: 'discovered',
    label: 'Candidate discovery',
    description: 'Semantic vector search + hard filters',
  },
  {
    key: 'scoring',
    label: 'Match scoring',
    description: 'Skills coverage, seniority, experience depth',
  },
  {
    key: 'engaging',
    label: 'Outreach simulation',
    description: 'Conversational interest assessment',
  },
  {
    key: 'ranking',
    label: 'Building shortlist',
    description: 'Combined score + tier classification',
  },
  { key: 'complete', label: 'Ready', description: 'Shortlist generated' },
];

export default function PipelineRun() {
  const { jobId, runId } = useParams();
  const { stages, shortlistId, error } = usePipelineStore();
  usePipelineSSE(runId);

  const completedCount = STAGE_DEFS.filter(
    (s) => stages[s.key]?.status === 'done',
  ).length;
  const progressPct = Math.round((completedCount / STAGE_DEFS.length) * 100);

  return (
    <PageWrapper title="Pipeline running">
      {/* Progress bar */}
      <div className="mb-8 rounded-2xl border border-teal-100 bg-white/80 p-5 shadow-[0_12px_28px_rgba(15,118,110,0.10)]">
        <div className="flex justify-between text-xs text-text-secondary mb-2">
          <span>Progress</span>
          <span className="font-semibold text-teal-700">{progressPct}%</span>
        </div>
        <div className="h-2 rounded-full bg-teal-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-500 transition-all duration-700"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Stage list */}
      <div className="space-y-3">
        {STAGE_DEFS.map((stage, i) => (
          <StageStatus
            key={stage.key}
            label={stage.label}
            description={stage.description}
            status={stages[stage.key]?.status ?? 'idle'}
            data={stages[stage.key]?.data}
            index={i + 1}
          />
        ))}
      </div>

      {/* Error state */}
      {error && (
        <div className="mt-6 p-4 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm">
          {error}
        </div>
      )}

      {/* CTA when complete */}
      {shortlistId && (
        <div className="mt-8 rounded-2xl border border-teal-100 bg-white/85 p-6 shadow-[0_12px_28px_rgba(15,118,110,0.10)]">
          <p className="font-semibold font-display mb-1">Shortlist ready</p>
          <p className="text-sm text-text-secondary mb-4">
            Candidates ranked by combined Match + Interest score.
          </p>
          <a
            href={`/shortlist/${jobId}`}
            className="btn-primary"
          >
            View shortlist →
          </a>
        </div>
      )}
    </PageWrapper>
  );
}
