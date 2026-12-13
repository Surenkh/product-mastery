import { lazy, Suspense, type ComponentType } from 'react';

const EvolutionTimelineVisual = lazy(() =>
  import('./OperatingModelVisuals').then((m) => ({ default: m.EvolutionTimelineVisual }))
);
const FeatureFactoryVisual = lazy(() =>
  import('./OperatingModelVisuals').then((m) => ({ default: m.FeatureFactoryVisual }))
);
const DualTrackVisual = lazy(() =>
  import('./OperatingModelVisuals').then((m) => ({ default: m.DualTrackVisual }))
);

const FourDeepCompetenciesVisual = lazy(() =>
  import('./ProductRoleVisuals').then((m) => ({ default: m.FourDeepCompetenciesVisual }))
);
const RoleBoundaryMapVisual = lazy(() =>
  import('./ProductRoleVisuals').then((m) => ({ default: m.RoleBoundaryMapVisual }))
);
const StageAndLadderVisual = lazy(() =>
  import('./ProductRoleVisuals').then((m) => ({ default: m.StageAndLadderVisual }))
);

const CommitmentTimingVisual = lazy(() =>
  import('./StrategyOkrVisuals').then((m) => ({ default: m.CommitmentTimingVisual }))
);
const StrategicContextStackVisual = lazy(() =>
  import('./StrategyOkrVisuals').then((m) => ({ default: m.StrategicContextStackVisual }))
);
const OkrCadenceBoardVisual = lazy(() =>
  import('./StrategyOkrVisuals').then((m) => ({ default: m.OkrCadenceBoardVisual }))
);

const PmfPyramidSpaceVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.PmfPyramidSpaceVisual }))
);
const ProductDeathSpiralVsCustDevVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.ProductDeathSpiralVsCustDevVisual }))
);
const CustomerDevEarlyvangelistVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.CustomerDevEarlyvangelistVisual }))
);
const EnterpriseSixRoleMapVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.EnterpriseSixRoleMapVisual }))
);
const MaslowWebHierarchyVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.MaslowWebHierarchyVisual }))
);
const BlankMarketTypeVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.BlankMarketTypeVisual }))
);
const ImportanceSatisfactionVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.ImportanceSatisfactionVisual }))
);
const KanoFramingVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.KanoFramingVisual }))
);
const OpportunityFramingCanvasVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.OpportunityFramingCanvasVisual }))
);
const DiscoveryRecruitingCohortsVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.DiscoveryRecruitingCohortsVisual }))
);
const DiscoveryInterviewAnatomyVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.DiscoveryInterviewAnatomyVisual }))
);
const EvidenceReferenceLadderVisual = lazy(() =>
  import('./CustomerDiscoveryVisuals').then((m) => ({ default: m.EvidenceReferenceLadderVisual }))
);

/**
 * Code-Split Registry mapping chapter `visualId` keys to interactive SVG labs.
 * Each Pillar's visual bundle loads lazily only when a learner opens that lesson.
 */
const VISUAL_MAP: Record<string, ComponentType> = {
  // Pillar 1
  'evolution-timeline': EvolutionTimelineVisual,
  'feature-factory-cascade': FeatureFactoryVisual,
  'empowered-dual-track': DualTrackVisual,
  'four-deep-competencies': FourDeepCompetenciesVisual,
  'role-boundary-map': RoleBoundaryMapVisual,
  'stage-and-ladder-matrix': StageAndLadderVisual,
  'commitment-timing-shift': CommitmentTimingVisual,
  'vision-strategy-principles': StrategicContextStackVisual,
  'okr-outcome-cadence': OkrCadenceBoardVisual,
  // Pillar 2 (12/12 chapter visual parity)
  'pmf-pyramid-space-split': PmfPyramidSpaceVisual,
  'product-death-spiral-vs-custdev': ProductDeathSpiralVsCustDevVisual,
  'customer-dev-earlyvangelist-loop': CustomerDevEarlyvangelistVisual,
  'enterprise-six-role-map': EnterpriseSixRoleMapVisual,
  'maslow-and-web-hierarchy': MaslowWebHierarchyVisual,
  'blank-market-type-selector': BlankMarketTypeVisual,
  'importance-satisfaction-explorer': ImportanceSatisfactionVisual,
  'kano-value-prop-framing': KanoFramingVisual,
  'opportunity-framing-canvas': OpportunityFramingCanvasVisual,
  'discovery-recruiting-cohorts': DiscoveryRecruitingCohortsVisual,
  'discovery-interview-anatomy': DiscoveryInterviewAnatomyVisual,
  'evidence-and-reference-ladder': EvidenceReferenceLadderVisual,
};

export function LessonVisual({ visualId }: { visualId: string }) {
  const VisualComponent = VISUAL_MAP[visualId];
  if (!VisualComponent) {
    return (
      <div className="visual-stage">
        <p style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)' }}>
          Interactive visual <strong style={{ color: 'var(--color-ink)' }}>{visualId}</strong> is scheduled for this chapter.
        </p>
      </div>
    );
  }
  return (
    <Suspense
      fallback={
        <div className="visual-stage" style={{ minHeight: 220, display: 'grid', placeItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-ink-muted)' }}>
            Sketching interactive diagram…
          </span>
        </div>
      }
    >
      <VisualComponent />
    </Suspense>
  );
}
