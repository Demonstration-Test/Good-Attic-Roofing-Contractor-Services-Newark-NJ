import assert from "node:assert/strict";
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

import { chromium } from "playwright";

const workspace = process.cwd();
const outputDirectory = path.join(workspace, "out");
const publishSegment = process.env.PUBLISH_BASE_PATH?.trim().replace(/^\/+|\/+$/g, "") ?? "";
const publishBasePath = publishSegment ? `/${publishSegment}` : "";
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

function resolveOutputFile(url) {
  const emittedPathname = decodeURIComponent(new URL(url, "http://localhost").pathname);
  if (publishBasePath && !(
    emittedPathname === publishBasePath || emittedPathname.startsWith(`${publishBasePath}/`)
  )) return null;
  const pathname = publishBasePath
    ? emittedPathname.slice(publishBasePath.length) || "/"
    : emittedPathname;
  let candidate = path.resolve(outputDirectory, `.${pathname}`);
  assert.ok(candidate.startsWith(outputDirectory), "Refused path outside the static output.");
  if (pathname.endsWith("/") || (existsSync(candidate) && statSync(candidate).isDirectory())) {
    candidate = path.join(candidate, "index.html");
  }
  return candidate;
}

const server = createServer((request, response) => {
  if (request.url === "/favicon.ico") {
    response.writeHead(204);
    response.end();
    return;
  }
  const file = resolveOutputFile(request.url ?? "/");
  if (!file || !existsSync(file) || !statSync(file).isFile()) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "Content-Type": contentTypes[path.extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
assert.ok(address && typeof address === "object");
const origin = `http://127.0.0.1:${address.port}`;
const siteRoot = `${origin}${publishBasePath}`;
const browser = await chromium.launch({ headless: true });

try {
  const errors = [];
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource:")) {
      errors.push(`console: ${message.text()}`);
    }
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`response: ${response.status()} ${response.url()}`);
  });
  page.on("requestfailed", (request) => {
    if (request.failure()?.errorText !== "net::ERR_ABORTED") {
      errors.push(`request: ${request.url()} (${request.failure()?.errorText ?? "unknown"})`);
    }
  });

  await page.goto(`${siteRoot}/`, { waitUntil: "networkidle" });
  assert.equal((await page.locator("main h1").textContent())?.trim(), "Protection, restored.");
  assert.equal(await page.locator(".service-list > li").count(), 6);
  assert.equal(await page.locator('a[href="tel:+19735827466"]').count() > 0, true);

  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.classList.contains("skip-link")), true);
  const focusOutline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  assert.equal(focusOutline, "solid");

  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(`${siteRoot}/services/roofing/`, { waitUntil: "networkidle" });
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    true,
  );

  await page.setViewportSize({ width: 720, height: 450 });
  await page.goto(`${siteRoot}/request/`, { waitUntil: "networkidle" });
  assert.equal(await page.locator('input[name="serviceId"]').count(), 6);
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    true,
  );
  await context.close();

  const noScriptContext = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const noScriptPage = await noScriptContext.newPage();
  await noScriptPage.goto(`${siteRoot}/request/`, { waitUntil: "load" });
  assert.equal((await noScriptPage.locator("main h1").textContent())?.trim(), "Prepare a service request");
  assert.equal(await noScriptPage.locator('input[name="serviceId"]').count(), 6);
  assert.equal(
    await noScriptPage.getByText("Demo only — nothing is sent or scheduled.", { exact: true }).count(),
    1,
  );
  await noScriptContext.close();

  const reducedContext = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  const reducedPage = await reducedContext.newPage();
  await reducedPage.goto(`${siteRoot}/`, { waitUntil: "networkidle" });
  assert.equal(await reducedPage.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), true);
  assert.equal(await reducedPage.locator('.weatherline-hero[data-quality-tier="static"]').count(), 1);
  assert.equal(await reducedPage.locator("canvas").count(), 0);
  assert.equal(await reducedPage.locator(".chalk-line-journey").evaluate((element) => getComputedStyle(element).display), "none");
  await reducedContext.close();

  assert.deepEqual(errors, []);
  console.log("Browser audit passed: keyboard focus, 320px and 200% reflow equivalent, no-JS content, reduced motion, and assets verified.");
} finally {
  await browser.close();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}
