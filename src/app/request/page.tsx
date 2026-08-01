import type { Metadata } from "next";

import { PhoneLink } from "@/components/phone-link";
import { ResponsiveDecorativeMedia } from "@/components/responsive-decorative-media";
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
      <section className="request-shell" aria-label="Local request preview">
        <RequestPreview />
        <aside className="request-callout">
          <ResponsiveDecorativeMedia role="request-gutter" className="request-callout__media" />
          <div className="request-callout__content">
            <h2>Before you continue</h2>
            <p>Your information stays in this browser. It is not sent, stored, or scheduled.</p>
            <span className="request-callout__line" aria-hidden="true" />
            <h2>Call instead</h2>
            <PhoneLink className="request-phone">{siteConfig.phone.display}</PhoneLink>
            <p>{siteConfig.hours.display}</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
