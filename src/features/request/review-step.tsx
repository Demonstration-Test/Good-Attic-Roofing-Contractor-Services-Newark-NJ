import { DemoNotice } from "@/components/demo-notice";

import { RequestErrorSummary } from "./request-error-summary";
import type { RequestEvent, RequestState, RequestSummary } from "./request-types";
import { previewRequestAdapter } from "./preview-request-adapter";

type ReviewStepProps = {
  state: RequestState;
  dispatch: React.Dispatch<RequestEvent>;
};

export function ReviewStep({ state, dispatch }: ReviewStepProps) {
  const result = previewRequestAdapter.prepare(state.values as Parameters<typeof previewRequestAdapter.prepare>[0]);

  return (
    <div className="request-step request-review-step">
      <DemoNotice />
      <header className="request-step-heading">
        <span className="request-kicker">Step 3 of 3</span>
        <h2>Review your request</h2>
        <p>Check this local summary before preparing it on screen.</p>
      </header>
      <RequestErrorSummary issues={state.issues} />
      {result.ok ? <RequestSummaryLedger summary={result.summary} /> : null}
      <div className="request-step-actions">
        <button className="action action--paper" type="button" onClick={() => dispatch({ type: "BACK" })}>
          Back
        </button>
        <button className="action action--dark" type="button" onClick={() => dispatch({ type: "PREPARE" })}>
          Prepare local summary
        </button>
      </div>
    </div>
  );
}

export function RequestSummaryLedger({
  summary,
  variant = "full",
}: {
  summary: RequestSummary;
  variant?: "full" | "prepared";
}) {
  const contactDetails = [summary.name, summary.phone].join(" · ");
  const rows = variant === "prepared"
    ? [
        ["Service", summary.service],
        ["Preferred callback", summary.callbackPeriod],
        ["Contact details", contactDetails],
      ]
    : [
        ["Service", summary.service],
        ["Name", summary.name],
        ["Phone", summary.phone],
        ["Email", summary.email || "Not provided"],
        ["Callback preference", summary.callbackPeriod],
        ["Concern", summary.description],
      ];

  return (
    <dl className="request-summary-ledger">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
