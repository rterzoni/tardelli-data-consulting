# Tardelli corporate website — V1.1 implementation report

Permit: TAO P5, `permit_sha256` `69c39b3aa29f71d6733b893aedc112e47987c36def46b0adedc53a948ecce190`.
Start: `p5-receipt-check` returned `start_allowed` at 2026-12-17T07:37:59Z (deadline 11:37:59Z).
Base and head A: `main` @ `aa05a3a7da1166642e08f532f30b153a4f09046e`. Branch: `claude/project-thread-2nn272`.
Specification: `docs/TARDELLI_WEBSITE_V1_IMPLEMENTATION_BRIEF.md` (blob `37a0b97adcb3a3e9d7828a0f9bb89a56d70837e1`, unchanged), the owner-approved V1.1 design handoff and the owner decisions bound in the permit.

## What changed

| Area | Change | Files |
| --- | --- | --- |
| Brand | Owner-approved horizontal logo (trimmed, background removed) replaces the placeholder mark; the link is named "Tardelli Data Consulting Pty Ltd, home" | `Logo.jsx`, `public/images/v1-1/tardelli-logo-h96.{png,webp}` |
| Header | White header, navy links, 3 px green active underline, Contact as a navy button; mobile menu unchanged in behaviour (Escape, close on navigation) | `SiteHeader.jsx` |
| Home hero | Full-width Brisbane evening skyline with a dark left fade, gold rule and eyebrow, slogan with "Creating Solutions." in mint, emerald primary and white outline secondary CTAs (labels and destinations unchanged), at-a-glance row. Below 1280 px the text sits on navy and a crop that keeps the bridge follows underneath | `Hero.jsx`, `public/images/v1-1/brisbane-skyline-*` |
| Home capabilities | "From data to dependable decisions." with green line icons in a divided grid (copy unchanged) | `Capabilities.jsx` |
| All pages | Same header, footer, container width (`max-w-7xl`), section rule and heading scale; inner pages get a navy hero band (the skyline is home only) | `PageHero.jsx`, `SectionHeading.jsx`, `Container.jsx` |
| Removed | `DataFlowGraphic.jsx` (the data line is part of the approved artwork) | — |
| Company details | Email `Rafael@tardellidataconsulting.com` (visible mailto in footer and on /contact), ABN 88 681 356 409, ACN 681 356 409 | `site-config.js` |
| Products | Identidade Cristã website link enabled (`https://identidadecrista.app.br/`); Global Insight card visible, link hidden; links limited to an approved host list | `site-config.js` |
| Metadata | `og:image` and `twitter:image` (1200 x 630), `summary_large_image` | `seo.js`, `public/images/v1-1/tardelli-social-1200x630.jpg` |
| Preview indexing | Only `tardellidataconsulting.com` is indexable. Any other host (www, Base44 previews, localhost, unknown, look-alikes) gets `<meta name="robots" content="noindex, nofollow">` and `X-Robots-Tag: noindex, nofollow`. Production keeps public pages indexable and the legal drafts at `noindex, follow` | `indexing.js`, `__root.jsx` |
| Tests | Empty-value assertions replaced by verified-value and conditional-rendering tests; new indexing tests | `tests/site-config.test.mjs`, `tests/indexing.test.mjs` |

Unchanged: `Base44Scripts` before `<Scripts />`, `data-react-root`, SSR on all pages, managed files, `vite.config.js`, `wrangler.jsonc`, dependencies, `.github/`, `base44/`, the contact form gate (`formEnabled: false`, server gate, admin-only `ContactEnquiry`), legal draft banners, robots.txt and sitemap.

## Owner decisions applied

- Corporate identifiers displayed (ABN Lookup, 2026-12-16: active from 08 Oct 2024; ACN shown as the ASIC registration on the ABN record).
- Identidade Cristã link enabled (HTTPS 200, no redirect, checked 2026-12-16). Global Insight: card visible, link hidden (its site redirects to a sign-in page).
- Social image: shipped for review and **subject to the owner's final visual approval** before merge.
- Design sources and reference stay outside Git; only derivatives are in `public/images/v1-1/`.
- Base44 image sync: the owner verifies after merge and sync.

## Images

| File | Size |
| --- | --- |
| `tardelli-logo-h96.webp` / `.png` (351 x 96) | 25 KB / 56 KB |
| `brisbane-skyline-960/1440/1942.avif` | 28 / 54 / 83 KB |
| `brisbane-skyline-960/1440/1942.webp` | 41 / 79 / 122 KB |
| `brisbane-skyline-1440.jpg` (fallback) | 111 KB |
| `brisbane-skyline-mobile-480/768.avif` | 18 / 41 KB |
| `brisbane-skyline-mobile-480/768.webp` | 27 / 59 KB |
| `tardelli-social-1200x630.jpg` | 153 KB |

Home image transfer in Chromium (AVIF): about 81 KB at 1440 px (logo + 1440 skyline) and about 67 KB at 375 px with a 2x display (logo + 768 crop). Inner pages load only the logo.

## Tests and QA

- `npm ci`, `npm run lint`, `npm run build`: pass.
- `node --import ./tests/register.mjs --test tests/site-config.test.mjs tests/indexing.test.mjs`: 17 of 17 pass.
- SSR smoke with `vite preview` and a `Host` header, 8 routes plus a 404:
  - `tardellidataconsulting.com`: no robots tag on the six public pages and the 404; `noindex, follow` on the two legal pages; no `X-Robots-Tag`.
  - `www.`, `*.base44.app`, `localhost`, `tardellidataconsulting.com.evil.com`: `X-Robots-Tag: noindex, nofollow` on every route; meta `noindex, nofollow` on public pages and the 404, `noindex, follow` on the legal pages (still noindex).
- Playwright (pre-installed Chromium):
  - All 8 routes return 200 and render their H1.
  - No horizontal overflow at 320, 375, 768 and 1440 px.
  - First Tab focuses the skip link, then the logo link, then the menu button (mobile) or first nav link (desktop).
  - Mobile menu opens, closes on Escape and on navigation (320, 375, 768).
  - With `prefers-reduced-motion: reduce`, transitions are 0.01 ms.
  - Hero text contrast, sampled against the brightest image pixel behind each text box at 1280, 1366, 1440 and 1920 px: at least 7.75:1.
  - Hero crop: bridge kept on the right at every width (mobile crop below 1280 px).
- Screenshots: desktop 1440 and mobile 375, viewport and full page, at 2x, for all eight routes (attached to the PR thread; baseline from `aa05a3a` kept for comparison).
- The only console error is the known sandbox 406 from a Base44 platform request with no app ID configured.

## Not verified here (owner)

1. Images load after merge and Base44 sync (`/images/v1-1/*` return 200).
2. On the published Base44 hosts: the production domain has no robots tag; preview and builder hosts show `noindex, nofollow`. Whether the Worker sees the custom domain in `Host` or `X-Forwarded-Host` is handled either way, but only a live check proves it.
3. Final visual approval of the social image.
4. Live site: on 2026-12-16 production was not yet serving merged V1 (no canonical or draft banners), so V1 and V1.1 both need a Base44 publish by the owner.
5. Deployed `ContactEnquiry` access rules (carried over from V1).
