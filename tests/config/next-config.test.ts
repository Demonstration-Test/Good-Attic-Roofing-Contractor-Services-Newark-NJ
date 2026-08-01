import { afterEach, describe, expect, it, vi } from "vitest";

const originalBasePath = process.env.PUBLISH_BASE_PATH;

async function loadConfig(value?: string) {
  vi.resetModules();
  if (value === undefined) {
    delete process.env.PUBLISH_BASE_PATH;
  } else {
    process.env.PUBLISH_BASE_PATH = value;
  }

  return (await import("../../next.config")).default;
}

afterEach(() => {
  vi.resetModules();
  if (originalBasePath === undefined) {
    delete process.env.PUBLISH_BASE_PATH;
  } else {
    process.env.PUBLISH_BASE_PATH = originalBasePath;
  }
});

describe("GitHub Pages base path", () => {
  it("normalizes a repository segment for Next.js", async () => {
    const config = await loadConfig("/Good-Attic-Roofing-Contractor-Services-Newark-NJ/");

    expect(config.basePath).toBe("/Good-Attic-Roofing-Contractor-Services-Newark-NJ");
  });

  it("keeps local builds at the domain root", async () => {
    const config = await loadConfig();

    expect(config.basePath).toBe("");
  });

  it("rejects nested or unsafe repository paths", async () => {
    await expect(loadConfig("owner/repository")).rejects.toThrow(
      "PUBLISH_BASE_PATH must contain a single repository segment.",
    );
  });
});
