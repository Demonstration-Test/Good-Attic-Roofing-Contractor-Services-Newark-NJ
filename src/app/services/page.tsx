import type { Metadata } from "next";

import { PageIntro } from "@/components/page-intro";
import { ServiceList } from "@/components/service-list";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the six service categories supplied for Good Attic & Roofing Contractor Services in Newark, New Jersey.",
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="inner-page">
      <PageIntro title="Services">
        <p>
          Choose the category that best matches your concern. Call to discuss what help is
          available, or prepare a local request summary that is not sent or scheduled.
        </p>
      </PageIntro>
      <section className="service-section service-section--page" aria-label="Service categories">
        <ServiceList />
      </section>
    </main>
  );
}
