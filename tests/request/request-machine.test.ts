import { describe, expect, it } from "vitest";

import {
  initialRequestState,
  requestReducer,
} from "@/features/request/request-machine";

function withValidDetails() {
  let state = requestReducer(initialRequestState, {
    type: "SELECT_SERVICE",
    serviceId: "gutter-cleaning",
  });
  state = requestReducer(state, { type: "CONTINUE" });
  state = requestReducer(state, { type: "UPDATE_FIELD", field: "name", value: "Alex Rivera" });
  state = requestReducer(state, { type: "UPDATE_FIELD", field: "phone", value: "973-555-0188" });
  state = requestReducer(state, { type: "UPDATE_FIELD", field: "email", value: "" });
  state = requestReducer(state, {
    type: "UPDATE_FIELD",
    field: "callbackPeriod",
    value: "no_preference",
  });
  state = requestReducer(state, {
    type: "UPDATE_FIELD",
    field: "description",
    value: "I would like help with gutter cleaning.",
  });
  return state;
}

describe("requestReducer", () => {
  it("starts in service with empty, non-persistent values", () => {
    expect(initialRequestState).toMatchObject({
      step: "service",
      values: {
        serviceId: "",
        name: "",
        phone: "",
        email: "",
        callbackPeriod: "no_preference",
        description: "",
      },
      issues: [],
    });
  });

  it("selects an approved service and advances to details", () => {
    const selected = requestReducer(initialRequestState, {
      type: "SELECT_SERVICE",
      serviceId: "roofing",
    });
    const advanced = requestReducer(selected, { type: "CONTINUE" });
    expect(advanced.step).toBe("details");
    expect(advanced.values.serviceId).toBe("roofing");
  });

  it("keeps service active and focuses it when selection is missing", () => {
    const state = requestReducer(initialRequestState, { type: "CONTINUE" });
    expect(state.step).toBe("service");
    expect(state.focusTarget).toBe("serviceId");
    expect(state.issues[0]?.field).toBe("serviceId");
  });

  it("keeps details active and focuses the first invalid field", () => {
    let state = requestReducer(initialRequestState, {
      type: "SELECT_SERVICE",
      serviceId: "roofing",
    });
    state = requestReducer(state, { type: "CONTINUE" });
    state = requestReducer(state, { type: "CONTINUE" });
    expect(state.step).toBe("details");
    expect(state.focusTarget).toBe("name");
  });

  it("advances valid details to review", () => {
    const review = requestReducer(withValidDetails(), { type: "CONTINUE" });
    expect(review.step).toBe("review");
    expect(review.issues).toEqual([]);
  });

  it("moves backward while preserving entered values", () => {
    const review = requestReducer(withValidDetails(), { type: "CONTINUE" });
    const details = requestReducer(review, { type: "BACK" });
    const service = requestReducer(details, { type: "BACK" });
    expect(details.step).toBe("details");
    expect(service.step).toBe("service");
    expect(service.values.name).toBe("Alex Rivera");
  });

  it("prepares a valid review without delivery metadata", () => {
    const review = requestReducer(withValidDetails(), { type: "CONTINUE" });
    const prepared = requestReducer(review, { type: "PREPARE" });
    expect(prepared.step).toBe("prepared");
    expect(prepared.summary?.service).toBe("Gutter cleaning");
  });

  it("keeps review active when prepare validation fails", () => {
    const review = requestReducer(withValidDetails(), { type: "CONTINUE" });
    const invalidReview = {
      ...review,
      values: { ...review.values, phone: "-------" },
    };
    const result = requestReducer(invalidReview, { type: "PREPARE" });
    expect(result.step).toBe("review");
    expect(result.focusTarget).toBe("request-error-summary");
    expect(result.issues[0]?.field).toBe("phone");
  });

  it("edits a prepared request with values intact", () => {
    const review = requestReducer(withValidDetails(), { type: "CONTINUE" });
    const prepared = requestReducer(review, { type: "PREPARE" });
    const edited = requestReducer(prepared, { type: "EDIT" });
    expect(edited.step).toBe("details");
    expect(edited.values.description).toBe("I would like help with gutter cleaning.");
  });

  it("clears every value and returns to service", () => {
    const state = requestReducer(withValidDetails(), { type: "CLEAR" });
    expect(state).toEqual(initialRequestState);
  });

  it("ignores events that are invalid for the current step", () => {
    expect(requestReducer(initialRequestState, { type: "PREPARE" })).toEqual(initialRequestState);
    expect(requestReducer(initialRequestState, { type: "BACK" })).toEqual(initialRequestState);
  });
});
