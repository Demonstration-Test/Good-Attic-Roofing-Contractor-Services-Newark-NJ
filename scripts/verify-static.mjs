import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { JSDOM } from "jsdom";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const workspace = path.resolve(scriptDirectory, "..");
const outputDirectory = path.join(workspace, "out");
const publishSegment = process.env.PUBLISH_BASE_PATH?.trim().replace(/^\/+|\/+$/g, "") ?? "";
const publishBasePath = publishSegment ? `/${publishSegment}` : "";
const routeSource = await readFile(path.join(workspace, "src", "content", "route-manifest.ts"), "utf8");
const routes = [...routeSource.matchAll(/"(\/[^"\n]*\/?)"/g)]
  .map((match) => match[1])
  .filter((route) => route === "/" || route.endsWith("/"));

assert.ok(routes.length > 0, "Route manifest could not be read.");
assert.equal(new Set(routes).size, routes.length, "Route manifest contains duplicates.");

function routeFile(route) {
  return route === "/"
    ? path.join(outputDirectory, "index.html")
    : path.join(outputDirectory, ...route.split("/").filter(Boolean), "index.html");
}

function localFile(urlPath) {
  const emittedPathname = decodeURIComponent(urlPath.split(/[?#]/, 1)[0]);
  const pathname = publishBasePath && (
    emittedPathname === publishBasePath || emittedPathname.startsWith(`${publishBasePath}/`)
  )
    ? emittedPathname.slice(publishBasePath.length) || "/"
    : emittedPathname;
  if (pathname === "/") return routeFile("/");
  if (pathname.endsWith("/")) return routeFile(pathname);
  if (path.extname(pathname)) return path.join(outputDirectory, ...pathname.split("/").filter(Boolean));
  return routeFile(`${pathname}/`);
}

const documents = new Map();
for (const route of routes) {
  const artifact = routeFile(route);
  assert.ok(existsSync(artifact), `Missing static artifact: ${path.relative(workspace, artifact)}`);
  const dom = new JSDOM(await readFile(artifact, "utf8"));
  documents.set(route, dom.window.document);
}

const expectedPhoneHref = "tel:+19735827466";
const expectedPhoneDisplay = "(973) 582-7466";
const expectedHours = "8 AM–8 PM every day";
const prohibitedClaims = [
  /\bfree estimates?\b/i,
  /\blicensed and insured\b/i,
  /\b24\s*\/\s*7\b/i,
  /\bemergency service\b/i,
  /\bfinancing available\b/i,
  /\bfamily[- ]owned\b/i,
  /\bcertified contractor\b/i,
  /\byears of experience\b/i,
  /\bwarranty\b/i,
];
const excludedReviewers = [
  "Doris Nicholson",
  "Sherree Hill",
  "Nena Rodriguez",
  "Suhad Ak Gowan",
  "Pat Taylor",
  "Francisco Colon",
  "Edward McGrady",
  "Angie Rocha",
  "Angela Ocasio Ocasio",
  "Cristina G",
  "Maria Maticorena",
  "Pebbles Smart",
  "Danza Alme",
  "Lorya Jones",
  "Sandra Omogbai",
  "Bris Bonilla",
  "Gladys Hunt",
];

for (const [route, document] of documents) {
  assert.ok(document.title.trim(), `${route} has no document title.`);
  assert.ok(document.querySelector("header.site-header"), `${route} is missing the site header.`);
  assert.ok(document.querySelector("main#main-content"), `${route} is missing the main landmark.`);
  assert.ok(document.querySelector("footer.site-footer"), `${route} is missing the site footer.`);

  const textDocument = document.cloneNode(true);
  textDocument.querySelectorAll("script, style").forEach((element) => element.remove());
  const text = textDocument.body.textContent.replace(/\s+/g, " ").trim();

  assert.ok(text.includes(expectedPhoneDisplay), `${route} is missing the approved phone display.`);
  assert.ok(text.includes(expectedHours), `${route} is missing the approved hours.`);
  assert.ok(text.includes("Newark, New Jersey"), `${route} is missing the approved location.`);
  assert.doesNotMatch(text, /\[(?:insert|placeholder|todo|tbd|business name|phone|address)[^\]]*\]/i);
  assert.doesNotMatch(
    text,
    /\b\d{1,5}\s+[A-Z][\w.'-]*(?:\s+[A-Z][\w.'-]*){0,4}\s+(?:Street|St\.|Avenue|Ave\.|Road|Rd\.|Boulevard|Blvd\.|Drive|Dr\.|Lane|Ln\.|Court|Ct\.|Place|Pl\.|Highway|Hwy)\b/,
    `${route} contains a public street address.`,
  );
  for (const pattern of prohibitedClaims) {
    assert.doesNotMatch(text, pattern, `${route} contains unsupported claim ${pattern}.`);
  }
  for (const reviewer of excludedReviewers) {
    assert.ok(!text.includes(reviewer), `${route} contains excluded reviewer ${reviewer}.`);
  }

  const phoneLinks = [...document.querySelectorAll('a[href^="tel:"]')];
  assert.ok(phoneLinks.length > 0, `${route} has no phone-first contact link.`);
  for (const link of phoneLinks) {
    assert.equal(link.getAttribute("href"), expectedPhoneHref, `${route} contains an inconsistent phone link.`);
  }

  for (const element of document.querySelectorAll("a[href], link[href], script[src], img[src], source[srcset]")) {
    const value = element.getAttribute("href") ?? element.getAttribute("src") ?? element.getAttribute("srcset");
    if (!value) continue;
    const localValues = value.split(",").map((candidate) => candidate.trim().split(/\s+/, 1)[0]);
    for (const localValue of localValues) {
      if (!localValue.startsWith("/") || localValue.startsWith("//")) continue;
      const target = localFile(localValue);
      assert.ok(existsSync(target), `${route} references missing local target ${localValue}.`);
    }
  }
}

const home = documents.get("/");
const heroMedia = home.querySelector('picture[data-decorative-media="weatherline-hero"]');
assert.ok(heroMedia, "Homepage is missing the responsive decorative hero media.");
assert.equal(heroMedia.querySelector("img")?.getAttribute("alt"), "", "Hero media must remain decorative.");
assert.equal(heroMedia.querySelectorAll("source").length, 4, "Hero media must emit mobile and desktop AVIF/WebP sources.");
assert.ok(
  [...heroMedia.querySelectorAll("source")].some((source) => source.getAttribute("media") === "(max-width: 760px)"),
  "Hero media is missing its mobile source contract.",
);
assert.equal(home.querySelectorAll("canvas").length, 0, "Homepage should not emit a server-rendered canvas.");
assert.equal(home.querySelectorAll(".service-list > li").length, 6, "Homepage must expose six services.");

const reviews = documents.get("/reviews/");
assert.equal(reviews.querySelectorAll("figure.review-entry").length, 6, "Reviews page must expose six reviews.");

const request = documents.get("/request/");
assert.equal(request.querySelectorAll('input[name="serviceId"]').length, 6, "Request page must emit six choices.");
assert.ok(
  request.querySelector('picture[data-decorative-media="request-gutter"]'),
  "Request page is missing the decorative gutter rail media.",
);
assert.ok(
  request.body.textContent.includes("Demo only — nothing is sent or scheduled."),
  "Request page must emit the honest no-send notice without JavaScript.",
);

const emittedCssLinks = [...home.querySelectorAll('link[rel="stylesheet"]')]
  .map((link) => link.getAttribute("href"))
  .filter(Boolean);
assert.ok(emittedCssLinks.length > 0, "Homepage emitted no stylesheet.");
const emittedCss = (await Promise.all(
  emittedCssLinks.map((href) => readFile(localFile(href), "utf8")),
)).join("\n");
assert.match(emittedCss, /prefers-reduced-motion:\s*reduce/, "Reduced-motion CSS was not emitted.");

console.log(`Static audit passed: ${routes.length} routes, responsive media, local links/assets, and factual boundaries verified.`);
