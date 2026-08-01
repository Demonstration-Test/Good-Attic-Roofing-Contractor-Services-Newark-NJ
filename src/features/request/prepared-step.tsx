import { DemoNotice } from "@/components/demo-notice";
import { PhoneLink } from "@/components/phone-link";
import { siteConfig } from "@/content/site-config";

import { RequestSummaryLedger } from "./review-step";
import type { RequestEvent, RequestSummary } from "./request-types";

type PreparedStepProps = {
  summary: RequestSummary;
  dispatch: React.Dispatch<RequestEvent>;
};

export function PreparedStep({ summary, dispatch }: PreparedStepProps) {
  return (
    <div className="request-step request-prepared-step">
      <DemoNotice />
      <header className="request-step-heading">
        <span className="request-kicker">Local preview ready</span>
        <h2>Request prepared—not sent or scheduled.</h2>
        <p>
          This summary exists only on this screen. Call {siteConfig.phone.display} to contact the
          business.
        </p>
      </header>
      <RequestSummaryLedger summary={summary} />
      <div className="request-step-actions request-prepared-actions">
        <PhoneLink className="action action--primary" ariaLabel="Call now">Call now</PhoneLink>
        <button className="action action--paper" type="button" onClick={() => dispatch({ type: "EDIT" })}>
          Edit request
        </button>
        <button className="request-clear" type="button" onClick={() => dispatch({ type: "CLEAR" })}>
          Clear request
        </button>
      </div>
    </div>
  );
}
