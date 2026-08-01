import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BusinessHours } from "@/components/business-hours";
import { DemoNotice } from "@/components/demo-notice";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

describe("site shell", () => {
  it("keeps the approved navigation and phone link visible", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "Good Attic & Roofing Contractor Services" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getAllByRole("link", { name: "Services" })[0]).toHaveAttribute("href", "/services");
    expect(screen.getAllByRole("link", { name: "Reviews" })[0]).toHaveAttribute("href", "/reviews");
    expect(screen.getAllByRole("link", { name: "Request" })[0]).toHaveAttribute("href", "/request");
    const phoneLinks = screen.getAllByRole("link", { name: /call \(973\) 582-7466/i });
    expect(phoneLinks).toHaveLength(2);
    for (const phoneLink of phoneLinks) {
      expect(phoneLink).toHaveAttribute("href", "tel:+19735827466");
    }
  });

  it("renders supplied hours without a calculated open status", () => {
    render(<BusinessHours />);
    expect(screen.getByText("8 AM–8 PM every day")).toBeInTheDocument();
    expect(screen.queryByText(/open now|closed now/i)).not.toBeInTheDocument();
  });

  it("states the local demo boundary plainly", () => {
    render(<DemoNotice />);
    expect(screen.getByText("Demo only — nothing is sent or scheduled.")).toBeInTheDocument();
  });

  it("repeats only approved global facts in the footer", () => {
    render(<SiteFooter />);
    expect(screen.getByText("Newark, New Jersey")).toBeInTheDocument();
    expect(screen.getByText("8 AM–8 PM every day")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /\(973\) 582-7466/i })).toHaveAttribute(
      "href",
      "tel:+19735827466",
    );
    expect(screen.queryByText(/91 halsey/i)).not.toBeInTheDocument();
  });
});
