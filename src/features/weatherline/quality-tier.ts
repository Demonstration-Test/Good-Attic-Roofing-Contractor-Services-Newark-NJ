export type QualityTier = "full" | "reduced" | "static";

export type QualitySignals = {
  prefersReducedMotion?: boolean;
  saveData?: boolean;
  webglAvailable?: boolean;
  viewportWidth?: number;
  deviceMemory?: number;
  hardwareConcurrency?: number;
};

export type MotionBudget = {
  dpr: number;
  rainMarks: number;
  canvas: boolean;
};

const budgets: Record<QualityTier, MotionBudget> = {
  full: { dpr: 1.5, rainMarks: 500, canvas: true },
  reduced: { dpr: 1, rainMarks: 120, canvas: true },
  static: { dpr: 1, rainMarks: 0, canvas: false },
};

export function resolveQualityTier(signals: QualitySignals): QualityTier {
  if (
    signals.prefersReducedMotion === true ||
    signals.saveData === true ||
    signals.webglAvailable === false ||
    (signals.deviceMemory !== undefined && signals.deviceMemory <= 2)
  ) {
    return "static";
  }

  if (
    (signals.viewportWidth !== undefined && signals.viewportWidth < 768) ||
    (signals.deviceMemory !== undefined && signals.deviceMemory <= 4) ||
    (signals.hardwareConcurrency !== undefined && signals.hardwareConcurrency <= 4)
  ) {
    return "reduced";
  }

  return "full";
}

export function getMotionBudget(tier: QualityTier): MotionBudget {
  return budgets[tier];
}
