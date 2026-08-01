import Link from "next/link";

import { siteConfig } from "@/content/site-config";

import { PhoneLink } from "./phone-link";

const navItems = [
  { href: "/services/", label: "Services" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/request/", label: "Request" },
] as const;

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav className={mobile ? "mobile-nav" : "desktop-nav"} aria-label={mobile ? "Mobile navigation" : "Primary navigation"}>
      {navItems.map((item) => (
        <Link key={item.href} href={item.href} prefetch={false}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label={siteConfig.name} prefetch={false}>
          <span>Good Attic &amp; Roofing</span>
          <span>Contractor Services</span>
        </Link>
        <NavigationLinks />
        <PhoneLink className="header-phone" />
        <details className="mobile-menu">
          <summary aria-label="Open navigation">
            <span />
            <span />
            <span />
          </summary>
          <NavigationLinks mobile />
        </details>
      </header>
      <PhoneLink className="mobile-call-bar">Call {siteConfig.phone.display}</PhoneLink>
    </>
  );
}
