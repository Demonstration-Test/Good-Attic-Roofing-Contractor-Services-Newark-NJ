import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Good Attic & Roofing Contractor Services",
  description: "Owner-review demo for Good Attic & Roofing Contractor Services in Newark, New Jersey.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
