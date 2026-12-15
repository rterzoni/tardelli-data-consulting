// Focused checks for the V1 website rules (brief sections 3, 5 and 6).
// Run: node --import ./tests/register.mjs --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import {
  company,
  contactChannels,
  navLinks,
  legalLinks,
  noindexPaths,
  productLinks,
  products,
  safeEmail,
  safeExternalUrl,
  site,
  social,
} from "../src/lib/site-config.js";
import {
  CONTACT_FORM_DISABLED_MESSAGE,
  assertContactFormEnabled,
  isContactFormEnabled,
} from "../src/lib/contact-gate.js";
import { canonicalUrl, pageHead } from "../src/lib/seo.js";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("contact form is disabled by default and the gate refuses on the server", () => {
  assert.equal(contactChannels.formEnabled, false);
  assert.equal(isContactFormEnabled(), false);
  assert.throws(() => assertContactFormEnabled(), { message: CONTACT_FORM_DISABLED_MESSAGE });
  assert.doesNotThrow(() => assertContactFormEnabled({ formEnabled: true }));
  assert.equal(isContactFormEnabled({ formEnabled: "true" }), false, "only a real boolean enables it");
});

test("server function checks the gate before validation and before any Base44 call", () => {
  const source = read("src/lib/server-fns.js");
  const validatorGate = source.indexOf("assertContactFormEnabled();\n    return enquirySchema.parse");
  const handlerGate = source.indexOf("assertContactFormEnabled();", validatorGate + 1);
  const base44Call = source.indexOf("context.getBase44()");
  assert.ok(validatorGate > 0, "gate runs in the validator");
  assert.ok(handlerGate > validatorGate && handlerGate < base44Call, "gate runs again before Base44");
  assert.ok(!/asServiceRole/.test(source), "no service-role bypass");
  assert.ok(!/status:\s*"new"|source:\s*"website"/.test(source), "trusted fields are not set by visitors");
});

test("ContactEnquiry: public create closed, admin-only read/update/delete", () => {
  const text = read("base44/entities/ContactEnquiry.jsonc");
  const entity = JSON.parse(text);
  for (const action of ["create", "read", "update", "delete"]) {
    assert.deepEqual(entity.rls[action], { user_condition: { role: "admin" } }, action);
  }
});

test("unverified company details stay empty (nothing invented)", () => {
  for (const key of ["email", "phone", "abn", "acn", "logoUrl"]) {
    assert.equal(company[key], "", key);
  }
  assert.equal(company.location, "Brisbane, Queensland, Australia");
  assert.equal(company.name, "Tardelli Data Consulting Pty Ltd");
  for (const value of Object.values(social)) assert.equal(value, "");
});

test("external links: https only, empty or invalid values are hidden", () => {
  assert.equal(safeExternalUrl(""), "");
  assert.equal(safeExternalUrl("http://example.com"), "");
  assert.equal(safeExternalUrl("javascript:alert(1)"), "");
  assert.equal(safeExternalUrl("not a url"), "");
  assert.equal(safeExternalUrl("https://localhost"), "");
  assert.equal(safeExternalUrl("https://example.com/app"), "https://example.com/app");
  assert.equal(safeEmail("hello@example.com"), "hello@example.com");
  assert.equal(safeEmail("hello"), "");

  for (const product of products) {
    assert.deepEqual(productLinks(product), [], `${product.id} has no unverified links`);
  }
  const verified = productLinks({
    websiteUrl: "https://example.com",
    supportUrl: "http://insecure.example.com",
    privacyUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
  });
  assert.deepEqual(verified.map((link) => link.kind), ["website"]);
});

test("products carry scope limitations from the brief", () => {
  const [identidade, insight] = products;
  assert.match(identidade.scope, /not a substitute for qualified professional support/);
  assert.match(insight.scope, /not financial advice/);
  assert.match(insight.scope, /not an emergency alert service/);
  for (const product of products) assert.equal(product.status, "In development");
});

test("metadata: canonical, Open Graph and noindex for draft legal pages", () => {
  assert.equal(site.origin, "https://tardellidataconsulting.com");
  assert.equal(canonicalUrl("/"), "https://tardellidataconsulting.com/");
  const about = pageHead({ path: "/about", title: "About", description: "d" });
  assert.deepEqual(about.links, [{ rel: "canonical", href: "https://tardellidataconsulting.com/about" }]);
  assert.ok(about.meta.some((m) => m.property === "og:url" && m.content.endsWith("/about")));
  assert.ok(!about.meta.some((m) => m.name === "robots"));
  for (const { to } of legalLinks) {
    assert.ok(noindexPaths.includes(to), `${to} is noindex`);
    const head = pageHead({ path: to, title: "t", description: "d" });
    assert.ok(head.meta.some((m) => m.name === "robots" && m.content.startsWith("noindex")));
  }
});

test("sitemap lists every public page and no draft page; robots points to it", () => {
  const sitemap = read("public/sitemap.xml");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(locs.sort(), navLinks.map(({ to }) => canonicalUrl(to)).sort());
  for (const path of noindexPaths) assert.ok(!sitemap.includes(path));
  assert.match(read("public/robots.txt"), /Sitemap: https:\/\/tardellidataconsulting\.com\/sitemap\.xml/);
});

test("document language, skip link and managed scripts are kept", () => {
  const root = read("src/routes/__root.jsx");
  assert.equal(site.lang, "en-AU");
  assert.match(root, /<html lang=\{site\.lang\}>/);
  assert.match(root, /href="#main-content"/);
  assert.match(root, /<main id="main-content"/);
  assert.match(root, /<Base44Scripts \/>\s*<Scripts \/>/);
});

test("eight public routes still exist", () => {
  for (const file of [
    "index",
    "about",
    "consulting-services",
    "digital-products",
    "ai-innovation",
    "contact",
    "privacy-policy",
    "terms-of-use",
  ]) {
    assert.ok(read(`src/routes/${file}.jsx`).includes("createFileRoute"), file);
  }
});
