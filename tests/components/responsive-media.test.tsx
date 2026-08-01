import { readFileSync } from "node:fs";
import path from "node:path";

import { render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import HomePage from "@/app/page";
import RequestPage from "@/app/request/page";

const originalPublishBasePath = process.env.PUBLISH_BASE_PATH;

afterEach(() => {
  if (originalPublishBasePath === undefined) {
    delete process.env.PUBLISH_BASE_PATH;
  } else {
    process.env.PUBLISH_BASE_PATH = originalPublishBasePath;
  }
});

describe("responsive decorative media", () => {
  it("renders accessible desktop and mobile hero sources through the Pages base path", () => {
    process.env.PUBLISH_BASE_PATH = "/Good-Attic-Roofing-Contractor-Services-Newark-NJ/";

    const { container } = render(<HomePage />);
    const picture = container.querySelector<HTMLPictureElement>(
      '[data-decorative-media="weatherline-hero"]',
    );

    expect(picture).not.toBeNull();
    expect(picture?.querySelector('source[media="(max-width: 760px)"]')).toHaveAttribute(
      "srcset",
      "/Good-Attic-Roofing-Contractor-Services-Newark-NJ/media/weatherline-hero-mobile.avif",
    );
    expect(picture?.querySelector('source[type="image/avif"]:not([media])')).toHaveAttribute(
      "srcset",
      "/Good-Attic-Roofing-Contractor-Services-Newark-NJ/media/weatherline-hero-desktop.avif",
    );

    const fallback = picture?.querySelector("img");
    expect(fallback).toHaveAttribute("alt", "");
    expect(fallback).toHaveAttribute("width", "2560");
    expect(fallback).toHaveAttribute("height", "1440");
  });

  it("renders the request gutter rail as decorative responsive media", () => {
    const { container } = render(<RequestPage />);
    const picture = container.querySelector<HTMLPictureElement>(
      '[data-decorative-media="request-gutter"]',
    );

    expect(picture).not.toBeNull();
    expect(picture?.querySelector("img")).toHaveAttribute("alt", "");
  });

  it("removes the generic roof fallback from the hero and prepared request state", () => {
    const heroSource = readFileSync(
      path.join(process.cwd(), "src", "features", "weatherline", "weatherline-hero.tsx"),
      "utf8",
    );
    const preparedSource = readFileSync(
      path.join(process.cwd(), "src", "features", "request", "prepared-step.tsx"),
      "utf8",
    );

    expect(heroSource).not.toContain("ResolvedRoofContour");
    expect(heroSource).not.toContain("weatherline-scene");
    expect(preparedSource).not.toContain("ResolvedRoofContour");
  });
});
