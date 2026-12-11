# Tardelli corporate website — V1 implementation brief

Date: 11 December 2026. Status: specification for Claude; not a production approval.

## 1. Purpose and scope

Evolve the existing Base44 V0 into a credible public-facing Australian technology consultancy and digital product company website, and establish the corporate web presence needed for Apple Developer and Google Play organisation enrolment. Preserve the current visual foundation, eight public routes and native Base44 deployment architecture. No rebuild, client portal, payments, AI chatbot, admin UI or product-account integrations in this release.

Primary audience: Australian enterprise/public-sector technology stakeholders, prospective consulting clients, product users and developer programme verification teams. Language: Australian English. Product names retain their original language.

## 2. Baseline inspection

Repository: rterzoni/tardelli-data-consulting; baseline main tree 4faeb116a6cc89ffaa17a1035af82c9f933d31d8. The public URL supplied by the owner is https://tardellidataconsulting.com/; the reviewing agent could not independently load it, so findings below are code-level only.

- React 19, TanStack Start, file-based SSR routes and Base44/Cloudflare deployment; not a Vite SPA. Read AGENTS.md and README.md before changes.
- Existing routes: /, /about, /consulting-services, /digital-products, /ai-innovation, /contact, /privacy-policy, /terms-of-use.
- src/lib/site-config.js already centralises company, services, products and links; logoUrl, email, phone, ABN, ACN and product URLs are empty.
- src/components/site/Logo.jsx uses a placeholder mark and separate wordmark. A complete horizontal logo cannot simply be substituted in its existing 36px square mark slot.
- src/routes/about.jsx contains unverified origin-story wording and "our teams"; replace with truthful director-led positioning.
- src/components/site/ContactForm.jsx invokes src/lib/server-fns.js. The server validates bounded input with Zod and includes a honeypot, then creates ContactEnquiry as the visitor. base44/entities/ContactEnquiry.jsonc has unrestricted create and admin-only read/update/delete as declared; actual deployed access has not been verified. Direct SDK writes may bypass the server function and its controls. No demonstrated notification workflow or rate limit.
- LegalPage visibly labels the privacy and terms pages as drafts; the contact form nevertheless collects personal data. Prioritise a safe contact state.
- Per-route metadata exists; root has external font links and platform-managed favicon. Preserve Base44Scripts, managed files, router/build conventions and generated-file exclusions.

## 3. Brand and content rules

Use Tardelli as the brand; Tardelli Data Consulting Pty Ltd as the legal name. Keep tagline "Engineering Data. Building Intelligence. Creating Solutions." Navy #09243E, emerald #008854, gold #EFB529, white, restrained red. Use the owner-selected horizontal D monogram with the full Tardelli wordmark. Ask the owner to supply the approved high-resolution asset if missing; do not substitute a generated or invented brand. Deliver a transparent cropped web asset, a dark-background variant and a standalone mark/favicon only after the approved source is available. Preserve aspect ratio, provide accessible home link and avoid duplicated wordmark. Use SVG only if a genuine vector is available; don't misrepresent traced raster as original vector.

Company is director-led and based in Brisbane, Queensland. Professional experience in Queensland government data engineering, operational support, Microsoft Fabric, enterprise reporting, and governance is context for copy; do not identify specific agencies, recruitment intermediaries, client logos, internal datasets, platforms or contracts without explicit permission. No invented founding story, headcount, partnerships, testimonials, case-study metrics, years of experience, certification validity, security certifications, or guaranteed outcomes. Microsoft tools are competencies, not partnership endorsements. Confirm legal name, ABN/ACN and current status with ABN Lookup/ASIC or owner-approved current records before publishing. Do not publish private home address, invoices, tax, pay, family, or private project details. Show Brisbane, Queensland, Australia only. Corporate email must be verified and monitored before display. Never invent a mailbox.

## 4. Public content — implementation-ready copy

### Home (/)

Eyebrow: DATA · TECHNOLOGY · INNOVATION

H1: Engineering Data. Building Intelligence. Creating Solutions.

Lead: Tardelli Data Consulting is an Australian technology consultancy and digital product development company. We help organisations build reliable data platforms, turn information into actionable insight, and develop practical software solutions.

Primary CTA: Explore our consulting services. Secondary CTA: Discover our digital products.

Section: From data to dependable decisions.
Intro: A modern data platform should be more than a collection of tools. It should connect business needs, dependable engineering and the operational practices required to keep information useful over time.
Cards:
- Data engineering — Design and improve data ingestion, integration, transformation and modelling for reliable analytical workloads.
- Business intelligence & analytics — Build semantic models, reporting and analytical experiences that help teams make informed decisions.
- Microsoft Fabric & Azure — Design and support cloud data platforms using Microsoft technologies, with attention to reliability and maintainability.
- Architecture & governance — Establish clear data ownership, architecture patterns, quality controls and operating practices.
- Applied AI & automation — Explore targeted automation and AI capabilities with appropriate validation and human oversight.
- Digital product development — Design and develop software products that address real user needs.

Section: Three complementary areas of work.
Consulting: Enterprise data platforms, analytics and technical delivery.
Digital products: Purpose-built applications developed through an ongoing product development practice.
AI & innovation: Applied research into automation, intelligence and responsible AI engineering.

Section: Beyond consulting.
Intro: Our product development work brings together data, software and applied AI to address distinct user needs. Explore the products currently in development.
Render two product cards from the canonical product configuration (see section below).

CTA: Have a data or technology challenge?
Body: Tell us what you are trying to achieve, and we can discuss a practical approach.
Button: Contact Tardelli. Only direct visitors to a functioning contact path; if unavailable use an honest contact-status page.

### About (/about)

H1: An Australian technology company built around data.
Lead: Based in Brisbane, Tardelli combines hands-on technology consulting with a product development mindset.

Who we are:
Tardelli Data Consulting Pty Ltd is a director-led Australian technology business specialising in data engineering, analytics, cloud data platforms and business intelligence. Our approach brings together technical delivery, operational reliability and the practical needs of organisations that depend on their data.

Our consulting experience includes enterprise data environments and public-sector technology delivery, where maintainability, accountability and clear ownership matter. We focus on solutions that can be understood, supported and improved after the initial delivery.

Alongside consulting, we develop digital products and explore practical applications of artificial intelligence. This combination helps us continually refine our engineering practices and explore new ways of creating value through technology.

Section: Our approach.
- Understand the business problem before selecting technology.
- Build for reliability, maintainability and clear ownership.
- Use evidence, testing and documentation to support decisions.
- Treat privacy, security and responsible use of AI as design considerations.
- Communicate limitations and trade-offs openly.

Section: Technical leadership.
Copy: Tardelli's consulting practice is led by its director, with hands-on experience across data engineering, business intelligence, cloud data platforms and production operations.
Optional after approval: a director profile naming Rafael Tardelli, professional photo, LinkedIn and verified Microsoft certifications. Candidate qualifications: Azure Data Engineer Associate, Power BI Data Analyst Associate, Power Platform App Maker Associate. Verify exact names, issue/expiry/retirement status and whether to describe as previously earned before display. No badge or claim of active status without evidence.

### Consulting Services (/consulting-services)

H1: Reliable data platforms. Practical technology delivery.
Lead: We help organisations design, implement and support the systems that connect data with business decisions.

Each service includes what it addresses, capabilities and typical outputs (illustrative, not promised).
1. Enterprise Data Engineering — fragmented or unreliable datasets. Ingestion, ETL/ELT, integration, orchestration, data quality and dimensional modelling. Outputs: documented pipelines, curated data layers, validation and monitoring.
2. Microsoft Fabric — modernise analytics workloads in a unified platform. Lakehouse, Warehouse, OneLake, notebooks, pipelines, semantic models and operational practices. Outputs: platform designs, implementation patterns and support documentation.
3. Azure Data Solutions — cloud-native data integration and storage. Architecture, integration, workload design and security considerations. Outputs: solution designs and maintainable integration components.
4. Business Intelligence & Power BI — inconsistent reporting and decision support. Semantic modelling, DAX, dashboards, reporting standards and performance optimisation. Outputs: reusable semantic models and business-facing reports.
5. Data Architecture — align technical patterns with business requirements. Integration patterns, data modelling, target-state design and architectural decisions. Outputs: architecture diagrams, design records and implementation guidance.
6. Data Governance — improve trust and accountability. Ownership, metadata, lineage, data quality and governance responsibilities. Outputs: governance models, standards and role definitions.
7. Data Platform Operations — support production reliability. Monitoring, incident response practices, release management, operational readiness and transition to BAU. Outputs: runbooks, support processes, monitoring designs and handover criteria.
8. Technology Consulting — clarify scope and technology decisions. Discovery, design assessment, technical advisory and delivery planning. Outputs: recommendations, options analysis and prioritised next steps.

Section: How we work.
Discovery → Design → Delivery → Operational readiness. Describe each in one sentence; no implied fixed engagement duration or SLA.

Section: Experience across complex environments.
Copy: Our experience includes enterprise and public-sector data environments, where data quality, governance, reliable reporting and sustainable operational practices are essential. Do not turn this into an agency endorsement or named case study without approval.

### Digital Products (/digital-products)

H1: Technology built around real needs.
Lead: Tardelli develops digital products that combine software engineering, data and thoughtful user experience. Each product serves a distinct audience and is developed with its own purpose and governance.

Identidade Cristã
Tagline: Faith, identity and spiritual growth.
Description: A Christian education and personal reflection platform designed to support structured learning, exploration of biblical principles and ongoing spiritual development. It brings together educational resources and guided self-reflection tools in a digital experience.
Audience: Individuals, families and Christian communities seeking educational and reflective resources.
Areas: Biblical learning; guided reflection; personal and spiritual development; structured educational content.
Scope: Educational and self-reflection tools, not medical, psychological or spiritual diagnoses; not a substitute for qualified professional support. Avoid claiming validated psychometric outcomes or suitability for unsupervised children.
Status: In development (iOS TestFlight in use according to owner context; do not display store availability). Candidate website: https://identidadecrista.app.br/ (owner confirmation and public HTTPS check required; other domain variants may exist). Store links hidden until verified.

Global Insight
Tagline: Global events, context and emerging risks.
Description: A data-driven intelligence platform designed to organise information about global events, geopolitical developments, economic indicators and emerging risks, helping users explore context, sources and relationships.
Audience: People seeking structured situational awareness and research context.
Areas: Event monitoring; source transparency; contextual analysis; risk exploration.
Scope: Informational and research purposes only. Not financial advice, not a prediction guarantee, and not an emergency alert service. Do not claim investment performance, predictive accuracy, real-time coverage or public access until verified.
Status: In development. Candidate website: https://globalinsightagency.com/ (owner confirmation and public HTTPS check required). No unverified store links.

Both: preserve independent visual identities, add verified support/privacy links when available. Do not assert company legal ownership of pre-existing IP or that the company is already the registered store publisher; owner and accountant/legal review required. Public copy can describe development work without ownership claims. Do not expose internal AI Orchestrator or Resource Manager details.

### AI & Innovation (/ai-innovation)

H1: Applied intelligence, engineered responsibly.
Lead: We explore how artificial intelligence and automation can improve the way people work with information, software and complex processes.

Focus areas:
- AI-enabled applications — integrating AI into targeted user workflows with clear boundaries.
- Intelligent automation — reducing repetitive work while preserving appropriate human decisions.
- Multi-agent orchestration — exploring coordination of specialised agents, controlled hand-offs and review.
- Knowledge management — making information easier to retrieve, organise and trace.
- Data-driven intelligence — connecting structured indicators and contextual information.
- Responsible AI — evaluation, transparency, privacy, security and human oversight.

Section: Our development principles.
Start with a defined problem; use the smallest appropriate solution; distinguish facts from model-generated suggestions; evaluate failure modes; keep sensitive data protected; retain human oversight for consequential decisions.
Clearly label these as research and development interests/capabilities; no claim of commercial availability of internal tooling.

### Contact (/contact)

H1: Start a conversation.
Lead: Tell us about your data platform, analytical challenge or technology project. We can discuss the context and a practical next step.
Company identity: Tardelli Data Consulting Pty Ltd — Brisbane, Queensland, Australia.
If verified email exists, render mailto and visible text. If neither email nor secure form is ready, show "Our online contact channels are being configured." Never promise delivery or response for a disabled or unmonitored channel. Form enabled only after gate in section 5 passes.
When enabled: labels Full name, Email address, Organisation (optional), Subject (optional), Message; privacy notice and link, and warning not to send credentials, sensitive personal information or confidential client data. Success: "Your enquiry has been received." No fake success or guaranteed response time.

### Footer and legal

Footer: full legal name, Brisbane, Queensland, Australia, verified identifiers and email when approved, current copyright year, key navigation and legal links. No empty social icons. Legal pages remain draft/private or present a short honest pending-review notice until approved; noindex drafts. If data collection is active, an accurate collection notice and reviewed privacy policy must be available. Separate corporate website policy from each app's policy. Draft review inputs: actual operators, data fields, purpose, Base44 hosting and analytics, access, retention/deletion, overseas disclosures where applicable, complaints/contact, applicable Australian Privacy Act/APP obligations and consumer law. Do not claim compliance without review; preserve non-excludable rights. Product-specific policies and minors' handling are outside this website release.

## 5. P0 — public contact security and privacy

Since the V0 is reportedly published, first check live visibility and owner notification setup. Until controls and policy are verified, default the contact form to disabled; enforce the gate server-side, not just in JSX. Prevent direct public ContactEnquiry writes while disabled. Keep existing records intact; do not run destructive migrations. Prefer verified email-only as initial contact channel if Base44 cannot provide a safe anonymous ingestion path within repo conventions.

If enabling a form: use documented Base44 mechanisms and AGENTS.md. Confirm real deployed RLS semantics for anonymous and ordinary authenticated callers, including direct SDK/HTTP access. Neither anonymous nor non-admin users may read/list/update/delete enquiries or set trusted status/source fields. Unrestricted public create can bypass the honeypot and validation; do not regard a server wrapper as sufficient protection. Do not use anonymous asServiceRole to bypass RLS (repo instructions prohibit it). If secure restricted ingestion cannot be supported, keep form off; explain the blocker. For an approved ingestion path add server-side bounds, validation, rate limiting/anti-abuse appropriate to the deployment, clear success/error handling, duplicate-submit prevention, no sensitive logging, and a monitored admin inbox/notification workflow. Test with synthetic data only in a safe preview/test environment, including direct-access negative tests and actual end-to-end delivery. No production spam/test submissions or new data collection without owner approval.

## 6. P1 — implementation details and acceptance criteria

- Update site-config.js and existing site components/routes; centralise factual copy/config, avoid duplicated data.
- Add conditional product/support links with valid HTTPS destinations; hide empty or unverified links. No app-store badges before launch.
- Use one canonical origin https://tardellidataconsulting.com (confirm with owner and production redirect configuration). Add route-specific canonical and Open Graph metadata, sensible social image, robots/sitemap using supported TanStack/Base44 conventions; don't index legal drafts, preview URLs, internal pages or broken links. No fake structured data. Organisation JSON-LD only with verified public data; avoid home address.
- Set document language en-AU, semantic headings, landmarks, skip link, accessible focus/keyboard nav, responsive header/menu, meaningful alt text, adequate contrast and reduced-motion handling. Check 320/375/768/1440px.
- Preserve SSR and hydration, existing routes, Base44Scripts, managed runtime/error files, cloudflare/tanstack/vite integration and SDK paths. Don't add unnecessary dependencies or edit generated route tree. No secrets or personal data in source, docs, screenshots or logs.
- Validate with npm ci, npm run lint, npm run build and route smoke tests per README; report environment blockers honestly. Add focused tests or reproducible QA for config, conditional links, form gating, direct permissions and accessible navigation. Verify production after owner-approved merge/publish, not assumed from source.
- Deliver a concise implementation report with changed files, test evidence, outstanding owner decisions, before/after screenshots if available, and release checklist. No merge or production publish without owner approval.

## 7. Owner verification and release checklist

- [ ] Confirm current corporate registration and public identifiers against official records. ABN Lookup and ASIC: https://abr.business.gov.au/ and https://asic.gov.au/.
- [ ] Confirm approved logo source and usage, corporate email and monitored inbox.
- [ ] Confirm product URLs, public availability, support contacts, privacy/terms and company IP arrangements.
- [ ] Approve director profile/credentials and any client names; default anonymous sector references.
- [ ] Review privacy/data handling and legal copy; approve safe contact operation.
- [ ] Verify public HTTPS website, routes, no login wall, domain association, contactability, canonical and mobile experience.
- [ ] Apple Developer organisation enrolment: legal entity, D-U-N-S, authority to bind company, work email on corporate domain and public functional website with substantive content. Official reference: https://developer.apple.com/help/account/membership/program-enrollment/ and https://developer.apple.com/help/account/membership/D-U-N-S/. Website alone does not guarantee approval. Check existing individual account conversion with Apple before changing the TestFlight setup.
- [ ] Google Play organisation enrolment: verify current official requirements, D-U-N-S/organisation details and contact verification as applicable; no assertion of approval. Separate app-specific policy and release readiness from corporate website.
- [ ] Owner approves PR and deployment; check actual public site after Base44 sync.

## 8. Handoff

Claude: implement P0 and P1 on this PR branch (or a dedicated implementation branch if the owner prefers), keep the specification in the repository, and report all owner-dependent items explicitly. Do not block safe improvements on missing assets or private data. Do not invent replacements. Do not change main, merge, publish or enrol in developer programmes. Return the PR for ChatGPT review before owner merge.
