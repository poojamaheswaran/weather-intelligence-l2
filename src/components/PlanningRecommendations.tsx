import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type {
  PlanningRecommendation,
  RecommendationLevel,
} from '../types/weather';

interface PlanningRecommendationsProps {
  recommendations: PlanningRecommendation[];
}

function LevelIcon({ level }: { level: RecommendationLevel }) {
  switch (level) {
    case 'caution':
      return (
        <AlertTriangle
          className="h-5 w-5 shrink-0 text-amber-600"
          aria-hidden="true"
        />
      );
    case 'positive':
      return (
        <CheckCircle2
          className="h-5 w-5 shrink-0 text-emerald-600"
          aria-hidden="true"
        />
      );
    case 'advisory':
    default:
      return (
        <Info className="h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
      );
  }
}

export function PlanningRecommendations({
  recommendations,
}: PlanningRecommendationsProps) {
  return (
    <section aria-labelledby="recommendations-heading">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2
          id="recommendations-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl"
        >
          Planning Recommendations
        </h2>
        <p className="text-xs text-slate-500">
          Rule-based guidance derived directly from live Open-Meteo metrics
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {recommendations.map((rec) => (
          <article
            key={rec.id}
            className="flex gap-3.5 rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="mt-0.5">
              <LevelIcon level={rec.level} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500">
                {rec.category}
              </p>
              <h3 className="mt-0.5 text-base font-semibold text-slate-900">
                {rec.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {rec.detail}
              </p>
              <p className="mt-2.5 border-t border-slate-100 pt-2 text-xs text-slate-500 tabular-nums">
                Basis: {rec.metricBasis}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
