import { services } from "@/content/services";

import { RequestErrorSummary } from "./request-error-summary";
import type { RequestEvent, RequestField, RequestState } from "./request-types";

type DetailsStepProps = {
  state: RequestState;
  dispatch: React.Dispatch<RequestEvent>;
};

const callbackPeriods = [
  { value: "morning_8_12", label: "Morning, 8 AM–12 PM" },
  { value: "afternoon_12_4", label: "Afternoon, 12–4 PM" },
  { value: "evening_4_8", label: "Evening, 4–8 PM" },
  { value: "no_preference", label: "No preference" },
] as const;

export function DetailsStep({ state, dispatch }: DetailsStepProps) {
  const issueFor = (field: RequestField) => state.issues.find((issue) => issue.field === field);
  const update = (field: Exclude<RequestField, "serviceId">, value: string) =>
    dispatch({ type: "UPDATE_FIELD", field, value });
  const selectedService = services.find((service) => service.id === state.values.serviceId);

  return (
    <div className="request-step request-details-step">
      <header className="request-step-heading">
        <span className="request-kicker">Step 2 of 3</span>
        <h2>{selectedService?.name ?? "Contact details"}</h2>
      </header>
      <RequestErrorSummary issues={state.issues} />
      <div className="request-fields">
        <RequestFieldControl label="Name" field="name" issue={issueFor("name")?.message}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={state.values.name}
            aria-invalid={Boolean(issueFor("name"))}
            aria-describedby={issueFor("name") ? "name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
        </RequestFieldControl>

        <RequestFieldControl label="Phone" field="phone" issue={issueFor("phone")?.message}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={state.values.phone}
            aria-invalid={Boolean(issueFor("phone"))}
            aria-describedby={issueFor("phone") ? "phone-error" : undefined}
            onChange={(event) => update("phone", event.target.value)}
          />
        </RequestFieldControl>

        <RequestFieldControl label="Email (optional)" field="email" issue={issueFor("email")?.message}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={state.values.email}
            aria-invalid={Boolean(issueFor("email"))}
            aria-describedby={issueFor("email") ? "email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
        </RequestFieldControl>

        <RequestFieldControl
          label="Preferred callback period"
          field="callbackPeriod"
          issue={issueFor("callbackPeriod")?.message}
        >
          <select
            id="callbackPeriod"
            name="callbackPeriod"
            value={state.values.callbackPeriod}
            aria-invalid={Boolean(issueFor("callbackPeriod"))}
            aria-describedby={issueFor("callbackPeriod") ? "callbackPeriod-error" : undefined}
            onChange={(event) => update("callbackPeriod", event.target.value)}
          >
            {callbackPeriods.map((period) => (
              <option key={period.value} value={period.value}>{period.label}</option>
            ))}
          </select>
        </RequestFieldControl>

        <RequestFieldControl
          className="request-field--wide"
          label="What do you need help with?"
          field="description"
          issue={issueFor("description")?.message}
        >
          <textarea
            id="description"
            name="description"
            rows={5}
            maxLength={500}
            value={state.values.description}
            aria-invalid={Boolean(issueFor("description"))}
            aria-describedby={issueFor("description") ? "description-error description-count" : "description-count"}
            onChange={(event) => update("description", event.target.value)}
          />
          <span className="request-character-count" id="description-count">
            {state.values.description.length}/500
          </span>
        </RequestFieldControl>
      </div>
      <div className="request-step-actions">
        <button className="action action--paper" type="button" onClick={() => dispatch({ type: "BACK" })}>
          Back
        </button>
        <button className="action action--primary" type="button" onClick={() => dispatch({ type: "CONTINUE" })}>
          Review request
        </button>
      </div>
    </div>
  );
}

function RequestFieldControl({
  label,
  field,
  issue,
  className = "",
  children,
}: {
  label: string;
  field: RequestField;
  issue?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`request-field ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      {children}
      {issue ? <p className="field-error" id={`${field}-error`}>{issue}</p> : null}
    </div>
  );
}
