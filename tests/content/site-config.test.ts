import { describe, expect, it } from "vitest";

import { siteConfig } from "@/content/site-config";

describe("siteConfig", () => {
  it("contains the approved public business facts", () => {
    expect(siteConfig).toMatchObject({
      name: "Good Attic & Roofing Contractor Services",
      location: "Newark, New Jersey",
      phone: {
        display: "(973) 582-7466",
        e164: "+19735827466",
        href: "tel:+19735827466",
      },
      hours: {
        display: "8 AM–8 PM every day",
        opens: "08:00",
        closes: "20:00",
      },
    });
    expect(siteConfig.hours.days).toEqual([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]);
  });

  it("does not expose unavailable identity or contact facts", () => {
    expect(siteConfig).not.toHaveProperty("address");
    expect(siteConfig).not.toHaveProperty("email");
    expect(siteConfig).not.toHaveProperty("domain");
    expect(siteConfig).not.toHaveProperty("canonicalUrl");
  });
});
