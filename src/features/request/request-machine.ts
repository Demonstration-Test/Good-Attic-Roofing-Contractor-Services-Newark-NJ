import { previewRequestAdapter, toFieldIssues } from "./preview-request-adapter";
import type { RequestInput } from "./request-schema";
import type {
  FieldIssue,
  RequestEvent,
  RequestState,
} from "./request-types";

export const initialRequestState: RequestState = {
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
};

function withIssues(
  state: RequestState,
  issues: FieldIssue[],
  focusTarget: RequestState["focusTarget"],
): RequestState {
  return { ...state, issues, focusTarget };
}

function asRequestInput(state: RequestState): RequestInput {
  return state.values as RequestInput;
}

export function requestReducer(
  state: RequestState,
  event: RequestEvent,
): RequestState {
  switch (event.type) {
    case "SELECT_SERVICE":
      if (state.step !== "service") return state;
      return {
        ...state,
        values: { ...state.values, serviceId: event.serviceId },
        issues: [],
        focusTarget: undefined,
      };

    case "UPDATE_FIELD":
      if (state.step !== "details") return state;
      return {
        ...state,
        values: { ...state.values, [event.field]: event.value },
        issues: state.issues.filter((issue) => issue.field !== event.field),
        focusTarget: undefined,
      };

    case "CONTINUE": {
      if (state.step === "service") {
        if (state.values.serviceId === "") {
          return withIssues(
            state,
            [{ field: "serviceId", message: "Choose a service." }],
            "serviceId",
          );
        }
        return { ...state, step: "details", issues: [], focusTarget: undefined };
      }

      if (state.step === "details") {
        const issues = toFieldIssues(state.values);
        if (issues.length > 0) {
          return withIssues(state, issues, issues[0]?.field);
        }
        return { ...state, step: "review", issues: [], focusTarget: undefined };
      }

      return state;
    }

    case "BACK":
      if (state.step === "details") {
        return { ...state, step: "service", issues: [], focusTarget: undefined };
      }
      if (state.step === "review") {
        return { ...state, step: "details", issues: [], focusTarget: undefined };
      }
      return state;

    case "PREPARE": {
      if (state.step !== "review") return state;
      const result = previewRequestAdapter.prepare(asRequestInput(state));
      if (!result.ok) {
        return withIssues(state, result.issues, "request-error-summary");
      }
      return {
        ...state,
        step: "prepared",
        issues: [],
        focusTarget: undefined,
        summary: result.summary,
      };
    }

    case "EDIT":
      if (state.step !== "prepared") return state;
      return {
        ...state,
        step: "details",
        issues: [],
        focusTarget: undefined,
        summary: undefined,
      };

    case "CLEAR":
      return initialRequestState;
  }
}
