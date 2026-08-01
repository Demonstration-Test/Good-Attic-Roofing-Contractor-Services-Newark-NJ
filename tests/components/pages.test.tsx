import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";
import PrivacyPage from "@/app/privacy/page";
import RequestPage from "@/app/request/page";
import ReviewsPage from "@/app/reviews/page";
import ServicePage, {
  generateStaticParams,
} from "@/app/services/[serviceId]/page";
import ServicesPage from "@/app/services/page";

describe("static pages", () => {
  it("renders the approved homepage conversion sequence", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1, name: "Protection, restored." })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /call \(973\) 582-7466/i })[0]).toHaveAttribute(
      "href",
      "tel:+19735827466",
    );
    expect(screen.getByRole("heading", { name: "Choose your concern" })).toBeInTheDocument();
    expect(screen.getByText("Mazed Shake")).toBeInTheDocument();
    expect(screen.getByText("Eileen Edwards")).toBeInTheDocument();
  });

  it("renders all six services on the overview", () => {
    render(<ServicesPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Services" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "View service" })).toHaveLength(6);
  });

  it("generates and renders every service route", async () => {
    expect(generateStaticParams()).toHaveLength(6);
    const page = await ServicePage({
      params: Promise.resolve({ serviceId: "gutter-cleaning" }),
    });
    render(page);
    expect(screen.getByRole("heading", { level: 1, name: "Gutter cleaning" })).toBeInTheDocument();
    expect(screen.getByText("Clearing gutters and downspouts.")).toBeInTheDocument();
  });

  it("renders exactly the six approved reviews", () => {
    render(<ReviewsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Customer reviews" })).toBeInTheDocument();
    expect(screen.getAllByLabelText("5 out of 5 stars")).toHaveLength(6);
  });

  it("renders the honest request entry state", () => {
    render(<RequestPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Prepare a service request" })).toBeInTheDocument();
    expect(screen.getByText("Demo only — nothing is sent or scheduled.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /call \(973\) 582-7466/i })).toHaveAttribute(
      "href",
      "tel:+19735827466",
    );
  });

  it("renders the demo privacy boundary", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Privacy and demo notice" })).toBeInTheDocument();
    expect(screen.getByText(/does not transmit, store, or schedule/i)).toBeInTheDocument();
  });
});
