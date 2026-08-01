import { describe, expect, it } from "vitest";

import { services } from "@/content/services";

const approvedServiceIds = [
  "roofing",
  "gutter-cleaning",
  "attic-insulation",
  "air-duct-dryer-vent-cleaning",
  "chimney-repair",
  "attic-fan-work",
] as const;

describe("services", () => {
  it("publishes exactly the six approved service categories", () => {
    expect(services.map((service) => service.id)).toEqual(approvedServiceIds);
    expect(services).toHaveLength(6);
  });

  it("gives every service a direct static route", () => {
    for (const service of services) {
      expect(service.href).toBe(`/services/${service.id}/`);
      expect(service.name).not.toMatch(/[\[\]]/);
      expect(service.summary).not.toMatch(/[\[\]]/);
    }
  });

  it("does not introduce unsupported service claims", () => {
    const publicCopy = JSON.stringify(services).toLowerCase();
    for (const prohibited of [
      "emergency",
      "storm",
      "commercial",
      "financing",
      "warranty",
      "inspection",
      "free estimate",
    ]) {
      expect(publicCopy).not.toContain(prohibited);
    }
  });
});
