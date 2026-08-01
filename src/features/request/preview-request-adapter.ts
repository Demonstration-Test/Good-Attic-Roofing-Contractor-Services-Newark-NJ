import { services } from "@/content/services";

import { requestSchema, type RequestInput } from "./request-schema";
import type {
  FieldIssue,
  PreviewResult,
  RequestField,
} from "./request-types";

const callbackLabels = {
  morning_8_12: "Morning, 8 AM–12 PM",
  afternoon_12_4: "Afternoon, 12–4 PM",
  evening_4_8: "Evening, 4–8 PM",
  no_preference: "No preference",
} as const;

const requestFields = new Set<RequestField>([
  "serviceId",
  "name",
  "phone",
  "email",
  "callbackPeriod",
  "description",
]);

export function toFieldIssues(input: unknown): FieldIssue[] {
  const result = requestSchema.safeParse(input);
  if (result.success) {
    return [];
  }

  const seenFields = new Set<RequestField>();
  return result.error.issues.flatMap((issue) => {
    const field = issue.path[0];
    if (typeof field !== "string" || !requestFields.has(field as RequestField)) return [];
    const requestField = field as RequestField;
    if (seenFields.has(requestField)) return [];
    seenFields.add(requestField);
    return [{ field: requestField, message: issue.message }];
  });
}

export const previewRequestAdapter = {
  prepare(input: RequestInput): PreviewResult {
    const parsed = requestSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, issues: toFieldIssues(input) };
    }

    const service = services.find((item) => item.id === parsed.data.serviceId);

    return {
      ok: true,
      summary: {
        service: service?.name ?? parsed.data.serviceId,
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        callbackPeriod: callbackLabels[parsed.data.callbackPeriod],
        description: parsed.data.description,
      },
    };
  },
};
