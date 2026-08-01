import type {
  CallbackPeriod,
  RequestInput,
  ServiceId,
} from "./request-schema";

export type RequestDraft = Omit<RequestInput, "serviceId"> & {
  serviceId: ServiceId | "";
};

export type RequestField = keyof RequestInput;

export type FieldIssue = {
  field: RequestField;
  message: string;
};

export type RequestSummary = {
  service: string;
  name: string;
  phone: string;
  email: string;
  callbackPeriod: string;
  description: string;
};

export type PreviewResult =
  | { ok: true; summary: RequestSummary }
  | { ok: false; issues: FieldIssue[] };

export type RequestStep = "service" | "details" | "review" | "prepared";

export type RequestState = {
  step: RequestStep;
  values: RequestDraft;
  issues: FieldIssue[];
  focusTarget?: RequestField | "request-error-summary";
  summary?: RequestSummary;
};

export type RequestEvent =
  | { type: "SELECT_SERVICE"; serviceId: ServiceId }
  | { type: "CONTINUE" }
  | {
      type: "UPDATE_FIELD";
      field: Exclude<RequestField, "serviceId">;
      value: string | CallbackPeriod;
    }
  | { type: "BACK" }
  | { type: "PREPARE" }
  | { type: "EDIT" }
  | { type: "CLEAR" };
