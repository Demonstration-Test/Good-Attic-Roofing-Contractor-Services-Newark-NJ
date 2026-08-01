import Link from "next/link";

import { BusinessHours } from "@/components/business-hours";
import { ArrowIcon } from "@/components/icons";
import { PhoneLink } from "@/components/phone-link";
import { ReviewLedger } from "@/components/review-ledger";
import { ServiceList } from "@/components/service-list";
import { siteConfig } from "@/content/site-config";
import { ChalkLineJourney } from "@/features/weatherline/chalk-line-journey";
import { WeatherlineHero } from "@/features/weatherline/weatherline-hero";

export default function HomePage() {
  return (
    <main id="main-content">
      <ChalkLineJourney />
      <section className="hero">
        <div className="hero-copy">
          <h1>Protection, restored.</h1>
          <p>
            Roofing, gutter cleaning, attic insulation, air-duct and dryer-vent cleaning,
            chimney repair, and attic-fan work in Newark, New Jersey.
          </p>
          <div className="hero-actions">
            <PhoneLink className="action action--primary">Call {siteConfig.phone.display}</PhoneLink>
            <Link className="action action--secondary" href="/request/" prefetch={false}>
              <span>Prepare a service request</span>
              <ArrowIcon className="icon" />
            </Link>
          </div>
          <BusinessHours />
        </div>
        <div className="hero-art">
          <WeatherlineHero />
        </div>
        <div className="hero-transition" aria-hidden="true" />
      </section>

      <section className="service-section" aria-labelledby="concern-heading">
        <header className="section-heading section-heading--light">
          <div>
            <h2 id="concern-heading">Choose your concern</h2>
            <p>Start with the service that best matches what you need.</p>
          </div>
          <span className="technical-line" aria-hidden="true" />
        </header>
        <ServiceList />
      </section>

      <section className="reviews-section" aria-labelledby="reviews-heading">
        <header className="section-heading section-heading--dark">
          <h2 id="reviews-heading">Customer reviews</h2>
          <span className="quote-mark" aria-hidden="true">”</span>
        </header>
        <ReviewLedger featuredOnly />
        <Link className="action action--outline-orange" href="/reviews/" prefetch={false}>
          <span>Read all reviews</span>
          <ArrowIcon className="icon" />
        </Link>
      </section>

      <section className="final-cta">
        <div>
          <h2>Start with a clear next step.</h2>
          <p>Call during the supplied business hours or prepare a local request summary.</p>
        </div>
        <div className="final-cta__actions">
          <PhoneLink className="action action--primary">Call {siteConfig.phone.display}</PhoneLink>
          <Link className="action action--dark" href="/request/" prefetch={false}>Prepare a request</Link>
        </div>
        <BusinessHours />
      </section>
    </main>
  );
}
