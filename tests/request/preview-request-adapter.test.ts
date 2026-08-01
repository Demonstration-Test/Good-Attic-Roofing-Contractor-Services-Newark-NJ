import { describe, expect, it } from "vitest";

import { previewRequestAdapter } from "@/features/request/preview-request-adapter";

const validInput = {
  serviceId: "gutter-cleaning" as const,
  name: "Alex Rivera",
  phone: "(973) 555-0188",
  email: "",
  callbackPeriod: "no_preference" as const,
  description: "I would like help with gutter cleaning.",
};

describe("previewRequestAdapter", () => {
  it("returns a human-readable local summary for valid input", () => {
    expect(previewRequestAdapter.prepare(validInput)).toEqual({
      ok: true,
      summary: {
        service: "Gutter cleaning",
        name: "Alex Rivera",
        phone: "(973) 555-0188",
        email: "",
        callbackPeriod: "No preference",
        description: "I would like help with gutter cleaning.",
      },
    });
  });

  it("returns field issues for invalid input", () => {
    const result = previewRequestAdapter.prepare({ ...validInput, phone: "-------" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ field: "phone" }),
        ]),
      );
    }
  });

  it("returns only the first helpful issue for each invalid field", () => {
    const result = previewRequestAdapter.prepare({ ...validInput, phone: "" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.filter((issue) => issue.field === "phone")).toHaveLength(1);
      expect(result.issues.find((issue) => issue.field === "phone")?.message).toBe(
        "Enter a phone number.",
      );
    }
  });

  it("never manufactures operational metadata", () => {
    const result = previewRequestAdapter.prepare(validInput);
    const serialized = JSON.stringify(result).toLowerCase();
    for (const prohibited of [
      "confirmationid",
      "timestamp",
      "delivered",
      "scheduled",
      "appointment",
      "staff",
    ]) {
      expect(serialized).not.toContain(prohibited);
    }
  });
});
