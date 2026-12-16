# Tardelli corporate website — V1 implementation report

Specification: `docs/TARDELLI_WEBSITE_V1_IMPLEMENTATION_BRIEF.md` (blob `37a0b97adcb3a3e9d7828a0f9bb89a56d70837e1`, unchanged).
Scope: P0 (contact security) and P1 (content, metadata, accessibility) from sections 4–6 of the brief.
Architecture preserved: TanStack Start SSR, Base44/Cloudflare build, eight public routes, `Base44Scripts`, managed files, SDK paths. No dependency changes; `.github/`, `package.json` and `package-lock.json` untouched.

## P0 — contact form (brief §5)

| Control | Where |
| --- | --- |
| Online form OFF by default (`contactChannels.formEnabled = false`) | `src/lib/site-config.js` |
| Server-side gate: the server function refuses in the validator and again in the handler, before any Base44 call | `src/lib/contact-gate.js`, `src/lib/server-fns.js` |
| Direct public writes closed: `ContactEnquiry` create is now admin-only (read/update/delete already admin-only). Existing records untouched, no migration | `base44/entities/ContactEnquiry.jsonc` |
| Visitors can no longer set trusted fields (`status`, `source` are left to entity defaults) | `src/lib/server-fns.js` |
| Honest contact state: "Our online contact channels are being configured." No promised response, no fake success | `src/routes/contact.jsx` |
| Form (for when it is enabled): brief labels, privacy notice and link, credentials warning, double-submit guard, exact success text | `src/components/site/ContactForm.jsx` |

Not done, by design: enabling the form. It needs a restricted ingestion path that does not rely on anonymous `asServiceRole`, rate limiting, a monitored notification workflow, a reviewed privacy policy and synthetic-data tests in a preview environment. All of these depend on the owner (see below). The deployed RLS has to be checked after Base44 sync, because the repository declares the rules but cannot prove what is live.

## P1 — content and site (brief §4, §6)

- All page copy updated to the brief's text: Home, About (director-led and no origin story or "teams"), Consulting Services (8 services with addresses/capabilities/illustrative outputs, Discovery→Operational readiness, sector-only experience), Digital Products (audience, focus areas, scope limitations, "In development"), AI & Innovation (labelled as R&D interests), Contact.
- Factual copy and config centralised in `src/lib/site-config.js`; unused `values` list removed.
- Product, support, privacy and store links: https-only via `safeExternalUrl()`/`productLinks()`; all empty, so hidden. No store badges.
- Metadata: `src/lib/seo.js` gives each route a title, description, canonical URL (`https://tardellidataconsulting.com`), Open Graph and Twitter tags. Draft legal pages get `noindex, follow`. There is no `og:image` yet because no approved social image exists.
- `public/robots.txt` and `public/sitemap.xml` list the six public pages and leave out the draft legal pages.
- No Organisation JSON-LD, because no public data has been verified yet.
- Accessibility changes:
  - `lang="en-AU"`, a skip link and a focusable `<main id="main-content">`.
  - Visible focus outlines and `prefers-reduced-motion` handling.
  - `aria-current` on navigation links; the mobile menu closes with Escape and on navigation.
  - Decorative icons hidden from assistive technology, and section headings and landmarks labelled.
  - Muted text on the navy background raised for contrast.
- Footer: legal name, Brisbane, Queensland, Australia, and the copyright year computed in the Australia/Brisbane time zone. ABN/ACN and email appear only when they are set. Empty social links are hidden.
- The privacy draft now states that the form is disabled. Both legal pages keep the "Draft pending legal review" banner.

## Tests and QA

- `node --import ./tests/register.mjs --test tests/site-config.test.mjs` runs 10 checks: the form gate, gate order in the server function, entity RLS, empty unverified details, https-only links, product scope text, canonical/noindex, the sitemap against the navigation, lang/skip link/`Base44Scripts`, and the eight routes. No new dependency is needed (Node 22 `node:test`).
- Ran `npm ci`, `npm run lint` and `npm run build`.
- Smoke test with `vite preview`: all eight routes return 200 and render the brief's H1; robots and sitemap return 200; an unknown route returns 404.
- Playwright at 320, 375, 768 and 1440 px: no horizontal overflow and exactly one `<main>` per page. The first Tab press focuses the skip link. The mobile menu opens and closes with Escape.
- The only console error is a 406 from a Base44 platform request, because no app ID is configured in this sandbox. It is an environment limit, not caused by this change.

## Owner decisions still needed

1. **Logo:** the approved horizontal D monogram and wordmark asset (high resolution). The placeholder mark stays until it is supplied.
2. **Corporate email:** a verified and monitored address (`company.email`).
3. **Identifiers:** ABN and ACN confirmed against ABN Lookup and ASIC (`company.abn`, `company.acn`).
4. **Canonical origin:** confirm `https://tardellidataconsulting.com` and the production redirect.
5. **Social image:** for `og:image`.
6. **Organisation JSON-LD:** approve the verified public data for it.
7. **Product links:** candidate URLs need confirmation and a public HTTPS check before they are added to `products[]`:
   - Identidade Cristã: `https://identidadecrista.app.br/`
   - Global Insight: `https://globalinsightagency.com/`
   - Support and privacy links are also needed. Company IP and store-publisher arrangements need review.
8. **Director profile:** name, photo, LinkedIn and Microsoft certifications (exact names and current status) are optional and need approval.
9. **Legal review:** privacy policy and terms of use. Remove `noindexPaths` entries once they are approved.
10. **Contact form:** approve a safe ingestion design (brief §5) before setting `formEnabled: true`.
11. **After Base44 sync:** verify the deployed `ContactEnquiry` RLS, including that anonymous and ordinary-user create are denied.
12. **Release checklist:** brief §7 (ASIC/ABN, Apple/Google enrolment, production verification after an owner-approved merge and publish).
