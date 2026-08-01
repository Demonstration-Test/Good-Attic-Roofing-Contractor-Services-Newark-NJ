import type { Metadata } from "next";

import { DemoNotice } from "@/components/demo-notice";
import { PageIntro } from "@/components/page-intro";
import { PhoneLink } from "@/components/phone-link";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: "Prepare a service request",
  description:
    "Prepare a local service-request summary. This owner-review demo does not send or schedule requests.",
};

export default function RequestPage() {
  return (
    <main id="main-content" className="inner-page request-page">
      <PageIntro title="Prepare a service request">
        <p>Build a request summary locally, then call the business to make contact.</p>
      </PageIntro>
      <section className="request-shell" aria-label="Local request preview">
        <div>
          <DemoNotice />
          <h2>Choose a service to begin.</h2>
          <p>
            The guided preview will organize your details in this browser. It does not transmit,
            store, or confirm anything.
          </p>
        </div>
        <aside className="request-callout">
          <h2>Call instead</h2>
          <PhoneLink className="request-phone">{siteConfig.phone.display}</PhoneLink>
          <p>{siteConfig.hours.display}</p>
        </aside>
      </section>
    </main>
  );
}
