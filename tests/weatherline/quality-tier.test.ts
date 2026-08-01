import { describe, expect, it } from "vitest";

import {
  getMotionBudget,
  resolveQualityTier,
  type QualitySignals,
} from "@/features/weatherline/quality-tier";

const capableDesktop: QualitySignals = {
  prefersReducedMotion: false,
  saveData: false,
  webglAvailable: true,
  viewportWidth: 1440,
  deviceMemory: 8,
  hardwareConcurrency: 8,
};

describe("resolveQualityTier", () => {
  it.each([
    ["reduced motion", { prefersReducedMotion: true }],
    ["save-data", { saveData: true }],
    ["missing WebGL", { webglAvailable: false }],
    ["two gigabytes of memory", { deviceMemory: 2 }],
  ])("selects the static tier for %s", (_label, override) => {
    expect(resolveQualityTier({ ...capableDesktop, ...override })).toBe("static");
  });

  it.each([
    ["a narrow viewport", { viewportWidth: 767 }],
    ["four gigabytes of memory", { deviceMemory: 4 }],
    ["four logical cores", { hardwareConcurrency: 4 }],
  ])("selects the reduced tier for %s", (_label, override) => {
    expect(resolveQualityTier({ ...capableDesktop, ...override })).toBe("reduced");
  });

  it("keeps the exact viewport boundary in the full tier", () => {
    expect(resolveQualityTier({ ...capableDesktop, viewportWidth: 768 })).toBe("full");
  });

  it("ignores signals the browser does not expose", () => {
    expect(
      resolveQualityTier({
        webglAvailable: true,
        viewportWidth: 1200,
      }),
    ).toBe("full");
  });

  it("gives static conditions precedence over reduced conditions", () => {
    expect(
      resolveQualityTier({
        ...capableDesktop,
        prefersReducedMotion: true,
        viewportWidth: 390,
      }),
    ).toBe("static");
  });
});

describe("getMotionBudget", () => {
  it("caps full rendering at 1.5 DPR and 500 rain marks", () => {
    expect(getMotionBudget("full")).toEqual({ dpr: 1.5, rainMarks: 500, canvas: true });
  });

  it("caps reduced rendering at 1 DPR and 120 rain marks", () => {
    expect(getMotionBudget("reduced")).toEqual({ dpr: 1, rainMarks: 120, canvas: true });
  });

  it("does not mount a canvas in the static tier", () => {
    expect(getMotionBudget("static")).toEqual({ dpr: 1, rainMarks: 0, canvas: false });
  });
});
