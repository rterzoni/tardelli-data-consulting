// Focused checks for the V1 website rules (brief sections 3, 5 and 6).
// Run: node --import ./tests/register.mjs --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { URL } from "node:url";
import {
  approvedProductHosts,
  approvedProductUrl,
  company,
  companyIdentifiers,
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
  socialImage,
} from "../src/lib/site-config.js";
import {
  CONTACT_FORM_DISABLED_MESSAGE,
  assertContactFormEnabled,
  isContactFormEnabled,
} from "../src/lib/contact-gate.js";
import { canonicalUrl, pageHead, socialImageUrl } from "../src/lib/seo.js";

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

const publicFile = (path) => new URL(`../public${path}`, import.meta.url);

// ATO ABN check: subtract 1 from the first digit, weight, sum, divisible by 89.
const validAbn = (abn) => {
  const d = abn.replace(/\s+/g, "").split("").map(Number);
  if (d.length !== 11) return false;
  d[0] -= 1;
  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  return d.reduce((sum, digit, i) => sum + digit * weights[i], 0) % 89 === 0;
};
// ASIC ACN check digit.
const validAcn = (acn) => {
  const d = acn.replace(/\s+/g, "").split("").map(Number);
  if (d.length !== 9) return false;
  const sum = d.slice(0, 8).reduce((total, digit, i) => total + digit * (8 - i), 0);
  return (10 - (sum % 10)) % 10 === d[8];
};

test("company details: owner-verified values only, nothing invented", () => {
  assert.equal(company.name, "Tardelli Data Consulting Pty Ltd");
  assert.equal(company.location, "Brisbane, Queensland, Australia");
  assert.equal(company.email, "Rafael@tardellidataconsulting.com");
  assert.equal(safeEmail(company.email), company.email);
  assert.equal(company.abn, "88 681 356 409");
  assert.equal(company.acn, "681 356 409");
  assert.ok(validAbn(company.abn), "ABN passes the ATO check");
  assert.ok(validAcn(company.acn), "ACN passes the ASIC check digit");
  assert.ok(company.abn.replace(/\s+/g, "").endsWith(company.acn.replace(/\s+/g, "")), "ABN embeds the ACN");
  // Still unverified: hidden.
  assert.equal(company.phone, "");
  for (const value of Object.values(social)) assert.equal(value, "");
  // Logo: a derived asset that ships in public/, never a design source.
  assert.match(company.logoUrl, /^\/images\/v1-1\/[\w.-]+\.png$/);
  assert.match(company.logoWebpUrl, /^\/images\/v1-1\/[\w.-]+\.webp$/);
  assert.ok(existsSync(publicFile(company.logoUrl)) && existsSync(publicFile(company.logoWebpUrl)));
});

test("identifiers and email render only when set and well formed", () => {
  assert.deepEqual(companyIdentifiers(company), ["ABN 88 681 356 409", "ACN 681 356 409"]);
  assert.deepEqual(companyIdentifiers({ abn: "", acn: "" }), []);
  assert.deepEqual(companyIdentifiers({ abn: "12 345", acn: "abc" }), [], "malformed values are hidden");
  assert.deepEqual(companyIdentifiers({ abn: "88 681 356 409", acn: "" }), ["ABN 88 681 356 409"]);
  assert.equal(safeEmail(""), "");
  assert.equal(safeEmail("not an email"), "");
  const footer = read("src/components/site/SiteFooter.jsx");
  assert.match(footer, /companyIdentifiers\(company\)/);
  assert.match(footer, /identifiers\.length > 0 &&/);
  assert.match(footer, /\{email && \(/);
  assert.match(read("src/routes/contact.jsx"), /\{email && \(/);
});

test("design sources stay outside Git; only derivatives are published", () => {
  const files = readdirSync(new URL("../public/images/v1-1/", import.meta.url));
  for (const file of files) {
    assert.match(file, /^(tardelli-logo|brisbane-skyline|tardelli-social)[\w.-]*\.(png|webp|avif|jpg)$/, file);
    assert.ok(!/^(home|reference|START-HERE)/i.test(file), file);
  }
  for (const source of ["assets", "reference", "design"]) {
    assert.ok(!existsSync(new URL(`../public/${source}`, import.meta.url)), `no ${source}/ in public`);
  }
  assert.match(read("src/components/site/Hero.jsx"), /alt=""/, "skyline is decorative");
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

  const [identidade, insight] = products;
  assert.deepEqual(productLinks(identidade), [
    { kind: "website", label: "Visit website", href: "https://identidadecrista.app.br/" },
  ]);
  assert.deepEqual(productLinks(insight), [], "Global Insight: card visible, link hidden");
  for (const product of products) {
    for (const link of productLinks(product)) {
      assert.ok(approvedProductHosts.includes(new URL(link.href).hostname), link.href);
    }
    for (const key of ["supportUrl", "privacyUrl", "appStoreUrl", "googlePlayUrl"]) {
      assert.equal(product[key], "", `${product.id}.${key} stays hidden`);
    }
  }
  assert.equal(approvedProductUrl("https://example.com"), "", "unapproved host is hidden");
  assert.equal(approvedProductUrl("http://identidadecrista.app.br/"), "", "http is hidden");
  assert.equal(approvedProductUrl("https://identidadecrista.app.br.evil.com/"), "");
  const verified = productLinks({
    websiteUrl: "https://globalinsightagency.com/",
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
  assert.ok(about.meta.some((m) => m.property === "og:image" && m.content === socialImageUrl()));
  assert.equal(socialImageUrl(), "https://tardellidataconsulting.com/images/v1-1/tardelli-social-1200x630.jpg");
  assert.ok(existsSync(publicFile(socialImage.path)));
  assert.deepEqual([socialImage.width, socialImage.height], [1200, 630]);
  assert.ok(about.meta.some((m) => m.name === "twitter:card" && m.content === "summary_large_image"));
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
