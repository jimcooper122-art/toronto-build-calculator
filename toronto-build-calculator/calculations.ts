import type {
  LotInputs,
  MultiplexResult,
  LanewayResult,
  GardenResult,
  Strategy,
  CalculationResults,
} from '@/types';

export function calculateMultiplex(inputs: LotInputs, lotArea: number): MultiplexResult {
  const { lotFrontage, lotDepth, frontSetback, isCorner } = inputs;
  const ineligibleReasons: string[] = [];

  if (lotArea < 200) ineligibleReasons.push('Lot area is below the 200 sqm minimum for up to 4 units');
  if (lotFrontage < 6) ineligibleReasons.push('Lot frontage is below the 6 m minimum for up to 4 units');

  const eligible = ineligibleReasons.length === 0;
  const appliedFrontSetback = Math.max(3, frontSetback);
  const buildableDepth = Math.max(0, lotDepth - appliedFrontSetback - 7.5);
  const maxLotCoverageSqm = 0.45 * lotArea;
  const maxGFA = maxLotCoverageSqm * 4;

  return {
    eligible,
    ineligibleReasons,
    maxUnits: eligible ? 4 : 1,
    frontSetback: appliedFrontSetback,
    interiorSideSetback: 0.9,
    exteriorSideSetback: isCorner ? 2.7 : 0.9,
    rearSetback: 7.5,
    buildableDepth,
    maxLotCoveragePercent: 45,
    maxLotCoverageSqm: Math.round(maxLotCoverageSqm * 10) / 10,
    maxGFA: Math.round(maxGFA),
    parkingRequired: 0,
  };
}

export function calculateLaneway(inputs: LotInputs, lotArea: number): LanewayResult {
  const { lotFrontage, lotDepth, frontSetback, hasLaneway } = inputs;
  const ineligibleReasons: string[] = [];

  if (!hasLaneway) ineligibleReasons.push('Lot does not abut a public laneway');
  if (lotDepth < 16) ineligibleReasons.push('Lot depth is below the 16 m minimum');

  const eligible = ineligibleReasons.length === 0;

  // Estimated rear yard = frontage × (lot depth × 0.35) as placeholder
  const rearYardEstimate = lotFrontage * (lotDepth * 0.35);
  const maxGFA = Math.min(60, rearYardEstimate);

  // Available depth = lot depth − front setback − assumed building depth 10m − 7.5m rear − 0.6m laneway setback
  const availableDepth = Math.max(0, lotDepth - frontSetback - 10 - 7.5 - 0.6);

  return {
    eligible,
    ineligibleReasons,
    maxGFA: Math.round(maxGFA * 10) / 10,
    maxHeightRearWall: 4,
    maxHeightPeak: 5,
    lanewaySetback: 0.6,
    sideSetback: 0.6,
    availableDepth: Math.round(availableDepth * 10) / 10,
    rearYardEstimate: Math.round(rearYardEstimate * 10) / 10,
  };
}

export function calculateGarden(inputs: LotInputs, lotArea: number): GardenResult {
  const { lotFrontage, lotDepth, frontSetback } = inputs;
  const ineligibleReasons: string[] = [];

  if (lotArea < 300) ineligibleReasons.push('Lot area is below the 300 sqm minimum for a garden suite');
  if (lotFrontage < 6) ineligibleReasons.push('Lot frontage is below the 6 m minimum');

  const eligible = ineligibleReasons.length === 0;

  const maxGFAByArea = 0.16 * lotArea;
  const maxGFAFlat = 60;
  const maxGFA = Math.min(maxGFAFlat, maxGFAByArea);

  // Available depth = lot depth − front setback − assumed building depth 10m − 1.5m rear setback
  const availableDepth = Math.max(0, lotDepth - frontSetback - 10 - 1.5);

  return {
    eligible,
    ineligibleReasons,
    maxGFA: Math.round(maxGFA * 10) / 10,
    maxGFAByArea: Math.round(maxGFAByArea * 10) / 10,
    maxGFAFlat,
    maxHeight: 6,
    rearSetback: 1.5,
    sideSetback: 0.6,
    availableDepth: Math.round(availableDepth * 10) / 10,
  };
}

export function calculateStrategies(
  multiplex: MultiplexResult,
  laneway: LanewayResult,
  garden: GardenResult
): { strategies: Strategy[]; bestStrategy: Strategy | null } {
  const strategies: Strategy[] = [];

  // Strategy A — Multiplex Only
  const stratA: Strategy = {
    id: 'A',
    name: 'Multiplex Only',
    units: multiplex.eligible ? 4 : 0,
    gfa: multiplex.eligible ? multiplex.maxGFA : 0,
    eligible: multiplex.eligible,
    ineligibleReason: multiplex.eligible ? undefined : multiplex.ineligibleReasons[0],
    components: ['4-unit multiplex'],
  };
  strategies.push(stratA);

  // Strategy B — Multiplex + Laneway
  const stratBEligible = multiplex.eligible && laneway.eligible;
  const stratB: Strategy = {
    id: 'B',
    name: 'Multiplex + Laneway Suite',
    units: stratBEligible ? 5 : 0,
    gfa: stratBEligible ? multiplex.maxGFA + Math.min(60, laneway.maxGFA) : 0,
    eligible: stratBEligible,
    ineligibleReason: stratBEligible
      ? undefined
      : !multiplex.eligible
      ? multiplex.ineligibleReasons[0]
      : laneway.ineligibleReasons[0],
    components: ['4-unit multiplex', 'laneway suite'],
  };
  strategies.push(stratB);

  // Strategy C — Multiplex + Garden
  const stratCEligible = multiplex.eligible && garden.eligible;
  const stratC: Strategy = {
    id: 'C',
    name: 'Multiplex + Garden Suite',
    units: stratCEligible ? 5 : 0,
    gfa: stratCEligible ? multiplex.maxGFA + garden.maxGFA : 0,
    eligible: stratCEligible,
    ineligibleReason: stratCEligible
      ? undefined
      : !multiplex.eligible
      ? multiplex.ineligibleReasons[0]
      : garden.ineligibleReasons[0],
    components: ['4-unit multiplex', 'garden suite'],
  };
  strategies.push(stratC);

  // Strategy D — Multiplex + Laneway + Garden
  const stratDEligible = multiplex.eligible && laneway.eligible && garden.eligible;
  const stratD: Strategy = {
    id: 'D',
    name: 'Multiplex + Laneway + Garden',
    units: stratDEligible ? 6 : 0,
    gfa: stratDEligible ? multiplex.maxGFA + Math.min(60, laneway.maxGFA) + garden.maxGFA : 0,
    eligible: stratDEligible,
    ineligibleReason: stratDEligible
      ? undefined
      : !multiplex.eligible
      ? multiplex.ineligibleReasons[0]
      : !laneway.eligible
      ? laneway.ineligibleReasons[0]
      : garden.ineligibleReasons[0],
    components: ['4-unit multiplex', 'laneway suite', 'garden suite'],
    note: 'Garden and laneway suites can both be built on the same lot — only one is required to be a rental unit. Confirm this interpretation with the City as this is an evolving area of policy.',
  };
  strategies.push(stratD);

  // Sort eligible strategies by units (desc), then GFA (desc)
  const eligible = strategies.filter((s) => s.eligible);
  eligible.sort((a, b) => b.units - a.units || b.gfa - a.gfa);

  const bestStrategy = eligible.length > 0 ? { ...eligible[0], isBest: true } : null;

  // Final display order: D, B, C, A
  const displayOrder: Array<'D' | 'B' | 'C' | 'A'> = ['D', 'B', 'C', 'A'];
  const sorted = displayOrder.map((id) => {
    const s = strategies.find((s) => s.id === id)!;
    if (bestStrategy && s.id === bestStrategy.id) return { ...s, isBest: true };
    return s;
  });

  return { strategies: sorted, bestStrategy };
}

export function buildSummaryText(best: Strategy | null, lotArea: number): string {
  if (!best) {
    return 'Based on the inputs provided, this lot does not appear to qualify for multiplex development as-of-right. This may be due to lot size constraints. Consider consulting a planning professional to explore rezoning or minor variance options.';
  }

  const gfaRounded = Math.round(best.gfa);

  if (best.id === 'D') {
    return `Your lot qualifies for up to ${best.units} units under a combined strategy: a 4-unit multiplex as your main building, a laneway suite off the rear lane, and a garden suite in your rear yard. This gives you an estimated ${gfaRounded} sqm of total floor area. This is the maximum permitted as-of-right — no rezoning or committee of adjustment approval required.`;
  }
  if (best.id === 'B') {
    return `Your lot qualifies for up to ${best.units} units: a 4-unit multiplex as your main building plus a laneway suite accessed from the rear lane. This gives you an estimated ${gfaRounded} sqm of total floor area — achievable as-of-right without a rezoning application.`;
  }
  if (best.id === 'C') {
    return `Your lot qualifies for up to ${best.units} units: a 4-unit multiplex as your main building plus a garden suite in the rear yard. This gives you an estimated ${gfaRounded} sqm of total floor area — achievable as-of-right without a rezoning application.`;
  }
  if (best.id === 'A') {
    return `Your lot qualifies for a 4-unit multiplex as the main building, providing up to ${best.units} units and an estimated ${gfaRounded} sqm of total floor area. This is permitted as-of-right — no rezoning required.`;
  }
  return '';
}

export function calculate(inputs: LotInputs): CalculationResults {
  const lotArea = Math.round(inputs.lotFrontage * inputs.lotDepth * 10) / 10;
  const multiplex = calculateMultiplex(inputs, lotArea);
  const laneway = calculateLaneway(inputs, lotArea);
  const garden = calculateGarden(inputs, lotArea);
  const { strategies, bestStrategy } = calculateStrategies(multiplex, laneway, garden);
  const summaryText = buildSummaryText(bestStrategy, lotArea);

  return { lotArea, multiplex, laneway, garden, strategies, bestStrategy, summaryText };
}
