import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import { describe, expect, it } from "vitest";

const workspace = process.cwd();

async function requestSource() {
  const directory = path.join(workspace, "src", "features", "request");
  const files = (await readdir(directory)).filter((file) => /\.tsx?$/.test(file));
  return Promise.all(files.map((file) => readFile(path.join(directory, file), "utf8")))
    .then((contents) => contents.join("\n"));
}

describe("public implementation boundaries", () => {
  it("keeps the request preview free of delivery and persistence APIs", async () => {
    const source = await requestSource();

    expect(source).not.toMatch(/\bfetch\s*\(/);
    expect(source).not.toMatch(/\bXMLHttpRequest\b|\bWebSocket\b|navigator\.sendBeacon/);
    expect(source).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie/);
    expect(source).not.toMatch(/<form\b|\baction\s*=/);
    expect(source).not.toMatch(/console\.|analytics|gtag\s*\(|dataLayer/);
  });

  it("ships responsive decorative media without the obsolete WebGL runtime", async () => {
    const [hero, media, css, packageJson] = await Promise.all([
      readFile(path.join(workspace, "src", "features", "weatherline", "weatherline-hero.tsx"), "utf8"),
      readFile(path.join(workspace, "src", "components", "responsive-decorative-media.tsx"), "utf8"),
      readFile(path.join(workspace, "src", "app", "globals.css"), "utf8"),
      readFile(path.join(workspace, "package.json"), "utf8"),
    ]);

    expect(hero).toContain("ResponsiveDecorativeMedia");
    expect(hero).not.toContain("ResolvedRoofContour");
    expect(hero).not.toContain("weatherline-scene");
    expect(media).toContain('media="(max-width: 760px)"');
    expect(media).toContain('alt=""');
    expect(packageJson).not.toContain('"@react-three/fiber"');
    expect(packageJson).not.toContain('"three"');
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    expect(css).toContain(".chalk-line-journey");
  });
});
