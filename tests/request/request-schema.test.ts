import { describe, expect, it } from "vitest";

import { requestSchema } from "@/features/request/request-schema";

const validInput = {
  serviceId: "gutter-cleaning",
  name: "Alex Rivera",
  phone: "(973) 555-0188",
  email: "alex@example.com",
  callbackPeriod: "no_preference",
  description: "I would like help with gutter cleaning.",
};

describe("requestSchema", () => {
  it("accepts and trims a valid local preview request", () => {
    expect(
      requestSchema.parse({
        ...validInput,
        name: "  Alex Rivera  ",
        description: "  I would like help with gutter cleaning.  ",
      }),
    ).toEqual(validInput);
  });

  it.each([
    "storm-damage",
    "commercial-roofing",
    "",
  ])("rejects unsupported service id %s", (serviceId) => {
    expect(requestSchema.safeParse({ ...validInput, serviceId }).success).toBe(false);
  });

  it("enforces the trimmed name boundaries", () => {
    expect(requestSchema.safeParse({ ...validInput, name: "A" }).success).toBe(false);
    expect(requestSchema.safeParse({ ...validInput, name: "A".repeat(81) }).success).toBe(false);
    expect(requestSchema.safeParse({ ...validInput, name: "  AR  " }).success).toBe(true);
  });

  it("requires a usable phone number", () => {
    for (const phone of ["-------", "123456", "1".repeat(16), "973 CALL NOW", "123456789012345678901"]) {
      expect(requestSchema.safeParse({ ...validInput, phone }).success).toBe(false);
    }
    for (const phone of ["973-555-0188", "+1 (973) 555.0188", "1234567"]) {
      expect(requestSchema.safeParse({ ...validInput, phone }).success).toBe(true);
    }
  });

  it("accepts an empty optional email but rejects invalid or oversized values", () => {
    expect(requestSchema.parse({ ...validInput, email: "" }).email).toBe("");
    expect(requestSchema.safeParse({ ...validInput, email: "not-an-email" }).success).toBe(false);
    expect(
      requestSchema.safeParse({ ...validInput, email: `${"a".repeat(245)}@example.com` }).success,
    ).toBe(false);
  });

  it.each(["morning_8_12", "afternoon_12_4", "evening_4_8", "no_preference"])(
    "accepts callback period %s",
    (callbackPeriod) => {
      expect(requestSchema.safeParse({ ...validInput, callbackPeriod }).success).toBe(true);
    },
  );

  it("rejects an unsupported callback period", () => {
    expect(requestSchema.safeParse({ ...validInput, callbackPeriod: "overnight" }).success).toBe(false);
  });

  it("enforces the trimmed description boundaries", () => {
    expect(requestSchema.safeParse({ ...validInput, description: "Too short" }).success).toBe(false);
    expect(requestSchema.safeParse({ ...validInput, description: "A".repeat(501) }).success).toBe(false);
    expect(requestSchema.safeParse({ ...validInput, description: `  ${"A".repeat(10)}  ` }).success).toBe(true);
  });
});
