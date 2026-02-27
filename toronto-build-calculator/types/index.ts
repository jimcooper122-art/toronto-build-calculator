export interface LotInputs {
  lotFrontage: number;
  lotDepth: number;
  frontSetback: number;
  hasLaneway: boolean;
  isCorner: boolean;
}

export interface MultiplexResult {
  eligible: boolean;
  ineligibleReasons: string[];
  maxUnits: number;
  frontSetback: number;
  interiorSideSetback: number;
  exteriorSideSetback: number;
  rearSetback: number;
  buildableDepth: number;
  maxLotCoveragePercent: number;
  maxLotCoverageSqm: number;
  maxGFA: number;
  parkingRequired: number;
}

export interface LanewayResult {
  eligible: boolean;
  ineligibleReasons: string[];
  maxGFA: number;
  maxHeightRearWall: number;
  maxHeightPeak: number;
  lanewaySetback: number;
  sideSetback: number;
  availableDepth: number;
  rearYardEstimate: number;
}

export interface GardenResult {
  eligible: boolean;
  ineligibleReasons: string[];
  maxGFA: number;
  maxGFAByArea: number;
  maxGFAFlat: number;
  maxHeight: number;
  rearSetback: number;
  sideSetback: number;
  availableDepth: number;
}

export interface Strategy {
  id: 'A' | 'B' | 'C' | 'D';
  name: string;
  units: number;
  gfa: number;
  eligible: boolean;
  ineligibleReason?: string;
  isBest?: boolean;
  components: string[];
  note?: string;
}

export interface CalculationResults {
  lotArea: number;
  multiplex: MultiplexResult;
  laneway: LanewayResult;
  garden: GardenResult;
  strategies: Strategy[];
  bestStrategy: Strategy | null;
  summaryText: string;
}
