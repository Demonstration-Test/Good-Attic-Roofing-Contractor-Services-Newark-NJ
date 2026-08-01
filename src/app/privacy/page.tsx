import type { Metadata } from "next";

import { DemoNotice } from "@/components/demo-notice";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Privacy and demo notice",
  description: "Privacy and non-transmission boundary for the owner-review website demo.",
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="inner-page privacy-page">
      <PageIntro title="Privacy and demo notice">
        <p>This page describes the current owner-review demo only.</p>
      </PageIntro>
      <article className="privacy-copy">
        <DemoNotice />
        <h2>No operational form is connected.</h2>
        <p>
          The request preview does not transmit, store, or schedule the information you enter. It
          does not use email delivery, a customer-management system, scheduling software, browser
          storage, analytics, cookies, or file uploads.
        </p>
        <h2>Your direct contact option</h2>
        <p>
          The phone link opens your device’s calling interface. Your phone provider’s normal terms
          and privacy practices apply to calls.
        </p>
        <h2>Future activation</h2>
        <p>
          A future operational version requires owner-approved delivery, consent, retention,
          security, and privacy terms before any request can be transmitted.
        </p>
      </article>
    </main>
  );
}
