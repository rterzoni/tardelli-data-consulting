// Preview-specific indexing protection (P5): production vs preview, public vs legal pages.
// Run: node --import ./tests/register.mjs --test tests/indexing.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import {
  PREVIEW_ROBOTS,
  isProductionHost,
  isProductionRequest,
  normalizeHost,
  robotsDirective,
} from "../src/lib/indexing.js";
import { legalLinks, navLinks, noindexPaths, site } from "../src/lib/site-config.js";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const publicPaths = navLinks.map(({ to }) => to);
const legalPaths = legalLinks.map(({ to }) => to);

test("only the exact production host is production", () => {
  assert.equal(site.productionHost, "tardellidataconsulting.com");
  for (const host of ["tardellidataconsulting.com", "TardelliDataConsulting.com", "tardellidataconsulting.com:443", "tardellidataconsulting.com."]) {
    assert.equal(isProductionHost(host), true, host);
  }
  for (const host of [
    "www.tardellidataconsulting.com",
    "tardelli-data-consulting.base44.app",
    "preview--tardelli.base44.app",
    "localhost",
    "localhost:3000",
    "127.0.0.1",
    "",
    undefined,
    null,
    "tardellidataconsulting.com.evil.com",
    "eviltardellidataconsulting.com",
    "tardellidataconsulting.co",
    "tardellidataconsulting.com/evil",
    "tardellidataconsulting.com evil",
  ]) {
    assert.equal(isProductionHost(host), false, String(host));
  }
  assert.equal(normalizeHost("a.example.com, tardellidataconsulting.com"), "a.example.com", "first forwarded entry only");
});

test("a request is production when Host or X-Forwarded-Host is the production host", () => {
  assert.equal(isProductionRequest(["tardellidataconsulting.com", ""]), true);
  assert.equal(isProductionRequest(["worker.internal", "tardellidataconsulting.com"]), true);
  assert.equal(isProductionRequest(["x.base44.app", ""]), false);
  assert.equal(isProductionRequest(["localhost", undefined]), false);
  assert.equal(isProductionRequest([]), false);
});

test("production: public pages indexable, legal drafts noindex, follow", () => {
  for (const path of publicPaths) assert.equal(robotsDirective({ production: true, path }), "", path);
  for (const path of legalPaths) {
    assert.ok(noindexPaths.includes(path));
    assert.equal(robotsDirective({ production: true, path }), "noindex, follow", path);
  }
});

test("preview: every page, legal and unknown included, is noindex, nofollow", () => {
  assert.equal(PREVIEW_ROBOTS, "noindex, nofollow");
  for (const path of [...publicPaths, ...legalPaths, "/does-not-exist"]) {
    assert.equal(robotsDirective({ production: false, path }), PREVIEW_ROBOTS, path);
  }
});

test("root route applies the protection to every page and as a response header", () => {
  const root = read("src/routes/__root.jsx");
  assert.match(root, /loader: \(\) => \(\{ production: isProductionRequest\(requestHosts\(\)\) \}\)/);
  assert.match(root, /loaderData\?\.production \? \[\] : \[\{ name: "robots", content: PREVIEW_ROBOTS \}\]/);
  assert.match(root, /"X-Robots-Tag": PREVIEW_ROBOTS/);
  assert.match(root, /getRequestHeader\("x-forwarded-host"\)/);
  assert.ok(!/console\.|JSON\.stringify\(getRequest/.test(root), "request headers are never logged or returned");
  // robots.txt keeps crawling allowed so crawlers can read noindex on previews.
  assert.doesNotMatch(read("public/robots.txt"), /Disallow: \/\s*$/m);
});
