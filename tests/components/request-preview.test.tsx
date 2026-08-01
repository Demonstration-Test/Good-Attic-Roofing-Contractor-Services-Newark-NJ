import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RequestPreview } from "@/features/request/request-preview";

async function reachDetails(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("radio", { name: "Roofing" }));
  await user.click(screen.getByRole("button", { name: "Continue" }));
  await screen.findByRole("button", { name: "Review request" });
}

async function fillValidDetails(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Name"), "Jordan Lee");
  await user.type(screen.getByLabelText("Phone"), "973-555-0198");
  await user.type(screen.getByLabelText("Email (optional)"), "jordan@example.com");
  await user.selectOptions(screen.getByLabelText("Preferred callback period"), "evening_4_8");
  await user.type(
    screen.getByLabelText("What do you need help with?"),
    "There is a loose-looking shingle near the rear roof edge.",
  );
}

async function reachReview(user: ReturnType<typeof userEvent.setup>) {
  await reachDetails(user);
  await fillValidDetails(user);
  await user.click(screen.getByRole("button", { name: "Review request" }));
  await screen.findByRole("heading", { name: "Review your request" });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("RequestPreview", () => {
  it("places the no-send notice before the first field and validates service selection", async () => {
    const user = userEvent.setup();
    render(<RequestPreview />);

    const notice = screen.getByText("Demo only — nothing is sent or scheduled.");
    const firstField = screen.getByRole("radio", { name: "Roofing" });
    expect(
      notice.compareDocumentPosition(firstField) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByText("Choose a service.")).toBeInTheDocument();
    expect(firstField).toHaveFocus();
  });

  it("validates details and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<RequestPreview />);
    await reachDetails(user);

    await user.click(screen.getByRole("button", { name: "Review request" }));

    expect(screen.getByText("Enter a name with at least 2 characters.")).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveFocus();
    expect(screen.getByText("Enter a phone number.")).toBeInTheDocument();
  });

  it("preserves entered details when moving back from review", async () => {
    const user = userEvent.setup();
    render(<RequestPreview />);
    await reachReview(user);

    await user.click(screen.getByRole("button", { name: "Back" }));

    expect(await screen.findByLabelText("Name")).toHaveValue("Jordan Lee");
    expect(screen.getByLabelText("Phone")).toHaveValue("973-555-0198");
    expect(screen.getByLabelText("Email (optional)")).toHaveValue("jordan@example.com");
    expect(screen.getByLabelText("Preferred callback period")).toHaveValue("evening_4_8");
  });

  it("reviews the human-readable local summary", async () => {
    const user = userEvent.setup();
    render(<RequestPreview />);
    await reachReview(user);

    expect(screen.getByRole("heading", { name: "Review your request" })).toBeInTheDocument();
    expect(screen.getByText("Roofing")).toBeInTheDocument();
    expect(screen.getByText("Jordan Lee")).toBeInTheDocument();
    expect(screen.getByText("Evening, 4–8 PM")).toBeInTheDocument();
    expect(screen.getByText(/loose-looking shingle/i)).toBeInTheDocument();
  });

  it("prepares without implying transmission and offers call, edit, and clear actions", async () => {
    const user = userEvent.setup();
    const scrollSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
    render(<RequestPreview />);
    await reachReview(user);

    await user.click(screen.getByRole("button", { name: "Prepare local summary" }));

    expect(
      await screen.findByRole("heading", { name: "Request prepared—not sent or scheduled." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Demo only — nothing is sent or scheduled.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Call now" })).toHaveAttribute(
      "href",
      "tel:+19735827466",
    );
    expect(screen.getByRole("button", { name: "Edit request" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Clear request" })).toBeInTheDocument();
    expect(screen.getByText("Preferred callback")).toBeInTheDocument();
    expect(screen.getByText("Contact details")).toBeInTheDocument();
    expect(screen.getByText(/Jordan Lee · 973-555-0198/)).toBeInTheDocument();
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(screen.queryByText(/confirmation|appointment|staff assigned|thank you|delivered/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/success/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Edit request" }));
    expect(await screen.findByLabelText("Name")).toHaveValue("Jordan Lee");

    await user.click(screen.getByRole("button", { name: "Review request" }));
    await screen.findByRole("heading", { name: "Review your request" });
    await user.click(screen.getByRole("button", { name: "Prepare local summary" }));
    await screen.findByRole("heading", { name: "Request prepared—not sent or scheduled." });
    await user.click(screen.getByRole("button", { name: "Clear request" }));
    expect(await screen.findByRole("heading", { name: "Choose a service" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Roofing" })).not.toBeChecked();
  });

  it("never uses network, form submission, persistence, analytics, or logging", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);
    const { container } = render(<RequestPreview />);

    await reachReview(user);
    fireEvent.click(screen.getByRole("button", { name: "Prepare local summary" }));
    await screen.findByRole("heading", { name: "Request prepared—not sent or scheduled." });

    expect(container.querySelector("form")).not.toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
    expect(logSpy).not.toHaveBeenCalled();
    expect(document.cookie).toBe("");
  });
});
