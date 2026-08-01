import type { Metadata } from "next";
import Link from "next/link";

import { ArrowIcon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";
import { ReviewLedger } from "@/components/review-ledger";

export const metadata: Metadata = {
  title: "Customer reviews",
  description:
    "Six customer reviews supplied for the Good Attic & Roofing Contractor Services owner-review demo.",
};

export default function ReviewsPage() {
  return (
    <main id="main-content" className="inner-page reviews-page">
      <PageIntro title="Customer reviews">
        <p>
          These six service-relevant reviews are reproduced from the supplied source. No aggregate
          score or total review count is claimed.
        </p>
      </PageIntro>
      <section className="reviews-section reviews-section--page" aria-label="Approved customer reviews">
        <ReviewLedger />
        <Link className="action action--outline-orange" href="/request/" prefetch={false}>
          <span>Prepare a service request</span>
          <ArrowIcon className="icon" />
        </Link>
      </section>
    </main>
  );
}
