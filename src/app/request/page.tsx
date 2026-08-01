import type { Metadata } from "next";

import { PageIntro } from "@/components/page-intro";
import { PhoneLink } from "@/components/phone-link";
import { siteConfig } from "@/content/site-config";
import { RequestPreview } from "@/features/request/request-preview";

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
        <RequestPreview />
        <aside className="request-callout">
          <h2>Call instead</h2>
          <PhoneLink className="request-phone">{siteConfig.phone.display}</PhoneLink>
          <p>{siteConfig.hours.display}</p>
        </aside>
      </section>
    </main>
  );
}
