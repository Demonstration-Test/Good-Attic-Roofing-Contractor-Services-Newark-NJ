import { DemoNotice } from "@/components/demo-notice";
import { BusinessHours } from "@/components/business-hours";
import { PhoneLink } from "@/components/phone-link";
import { ResponsiveDecorativeMedia } from "@/components/responsive-decorative-media";

import { RequestSummaryLedger } from "./review-step";
import type { RequestEvent, RequestSummary } from "./request-types";

type PreparedStepProps = {
  summary: RequestSummary;
  dispatch: React.Dispatch<RequestEvent>;
};

export function PreparedStep({ summary, dispatch }: PreparedStepProps) {
  return (
    <div className="request-step request-prepared-step">
      <section className="request-prepared-hero">
        <ResponsiveDecorativeMedia
          role="request-gutter"
          className="request-prepared-hero__media"
          priority
        />
        <header className="request-step-heading">
          <span className="request-kicker">Local preview ready</span>
          <h1>Request prepared—not sent or scheduled.</h1>
          <p>Nothing has been sent to the business. Call to make contact.</p>
        </header>
      </section>
      <section className="request-prepared-body" aria-labelledby="prepared-summary-heading">
        <h2 id="prepared-summary-heading">Your request</h2>
        <RequestSummaryLedger summary={summary} variant="prepared" />
        <div className="request-step-actions request-prepared-actions">
          <PhoneLink className="action action--primary" ariaLabel="Call now">Call now</PhoneLink>
          <button className="action action--paper" type="button" onClick={() => dispatch({ type: "EDIT" })}>
            Edit request
          </button>
          <button className="request-clear" type="button" onClick={() => dispatch({ type: "CLEAR" })}>
            Clear request
          </button>
        </div>
      </section>
      <aside className="request-prepared-boundary">
        <DemoNotice />
        <BusinessHours />
      </aside>
    </div>
  );
}
