import { describe, expect, it } from "vitest";

import { routeManifest } from "@/content/route-manifest";

describe("routeManifest", () => {
  it("contains exactly the approved static routes", () => {
    expect(routeManifest).toEqual([
      "/",
      "/services/",
      "/services/roofing/",
      "/services/gutter-cleaning/",
      "/services/attic-insulation/",
      "/services/air-duct-dryer-vent-cleaning/",
      "/services/chimney-repair/",
      "/services/attic-fan-work/",
      "/reviews/",
      "/request/",
      "/privacy/",
    ]);
  });
});
