import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { bodyFont, displayFont } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Good Attic & Roofing Contractor Services",
    template: "%s | Good Attic & Roofing Contractor Services",
  },
  description:
    "Roofing, gutter cleaning, attic insulation, air-duct and dryer-vent cleaning, chimney repair, and attic-fan work in Newark, New Jersey.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
