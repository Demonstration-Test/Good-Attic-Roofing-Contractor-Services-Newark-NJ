import Link from "next/link";

import { siteConfig } from "@/content/site-config";

import { BusinessHours } from "./business-hours";
import { PhoneLink } from "./phone-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <p className="footer-wordmark">{siteConfig.name}</p>
        <p>{siteConfig.location}</p>
      </div>
      <div className="footer-contact">
        <PhoneLink />
        <BusinessHours />
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/services/" prefetch={false}>Services</Link>
        <Link href="/reviews/" prefetch={false}>Reviews</Link>
        <Link href="/request/" prefetch={false}>Request</Link>
        <Link href="/privacy/" prefetch={false}>Privacy</Link>
      </nav>
      <p className="footer-demo">Owner-review demo. Requests are not transmitted or scheduled.</p>
    </footer>
  );
}
