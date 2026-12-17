import {
  Database,
  BarChart3,
  Cloud,
  Network,
  BrainCircuit,
  Code2,
  Server,
  ShieldCheck,
  Layers,
  Compass,
  BookOpen,
  Globe,
  Cpu,
  Workflow,
  Bot,
  Search,
  TrendingUp,
  Scale,
} from "lucide-react";

/**
 * Centralised company information.
 * Empty values are intentionally hidden across the site until the owner verifies them.
 * Never fill these with placeholders: an empty value renders nothing.
 */
export const company = {
  name: "Tardelli Data Consulting Pty Ltd",
  shortName: "Tardelli",
  descriptor: "Data Consulting",
  tagline: "Engineering Data. Building Intelligence. Creating Solutions.",
  description:
    "Tardelli Data Consulting is an Australian technology consultancy and digital product development company. We help organisations build reliable data platforms, turn information into actionable insight, and develop practical software solutions.",
  location: "Brisbane, Queensland, Australia",
  city: "Brisbane",
  region: "Queensland",
  country: "Australia",
  // Owner-approved horizontal logo (V1.1). Derived from the design handoff kept outside Git.
  logoUrl: "/images/v1-1/tardelli-logo-h96.png",
  logoWebpUrl: "/images/v1-1/tardelli-logo-h96.webp",
  logoWidth: 351,
  logoHeight: 96,
  // Owner-confirmed corporate mailbox (P5 owner decisions, 2026-12-16).
  email: "Rafael@tardellidataconsulting.com",
  // No verified phone number: stays empty and hidden.
  phone: "",
  // Owner-confirmed and checked on ABN Lookup on 2026-12-16 (active from 08 Oct 2024;
  // ASIC registration shown on the ABN record). Displayed per P5 owner decisions.
  abn: "88 681 356 409",
  acn: "681 356 409",
};

/** Dedicated social sharing image (1200 x 630), derived from the approved skyline and logo. */
export const socialImage = {
  path: "/images/v1-1/tardelli-social-1200x630.jpg",
  width: 1200,
  height: 630,
  alt: "Tardelli Data Consulting: Engineering Data. Building Intelligence. Creating Solutions.",
};

/**
 * Canonical public origin. Confirm with the owner and the production redirect configuration.
 * No trailing slash.
 */
export const site = {
  origin: "https://tardellidataconsulting.com",
  // The only host that may be indexed by search engines (owner decision). Every other host
  // (www, Base44 previews, localhost, unknown) is served with noindex. See src/lib/indexing.js.
  productionHost: "tardellidataconsulting.com",
  locale: "en_AU",
  lang: "en-AU",
};

/**
 * Contact channel gate (brief section 5, P0).
 * The online form stays OFF until the owner has verified: deployed ContactEnquiry access rules,
 * anti-abuse controls, a monitored notification workflow and a reviewed privacy policy.
 * This flag is enforced on the server in src/lib/server-fns.js, not only in the page.
 */
export const contactChannels = {
  formEnabled: false,
};

export const social = {
  linkedin: "",
  github: "",
  x: "",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Consulting Services", to: "/consulting-services" },
  { label: "Digital Products", to: "/digital-products" },
  { label: "AI & Innovation", to: "/ai-innovation" },
  { label: "Contact", to: "/contact" },
];

export const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Use", to: "/terms-of-use" },
];

/**
 * Pages excluded from indexing while their content is a draft pending review.
 * Kept in one place so page metadata and the sitemap agree (see tests/site-config.test.js).
 */
export const noindexPaths = ["/privacy-policy", "/terms-of-use"];

/** Returns the URL only if it is a valid absolute https URL; otherwise an empty string. */
export function safeExternalUrl(value) {
  if (typeof value !== "string" || value.trim() === "") return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && url.hostname.includes(".") ? url.href : "";
  } catch {
    return "";
  }
}

/** Product hosts the owner approved after a public HTTPS check. Any other host is hidden. */
export const approvedProductHosts = ["identidadecrista.app.br", "globalinsightagency.com"];

/** Returns the URL only if it is https and on the approved product host list. */
export function approvedProductUrl(value) {
  const href = safeExternalUrl(value);
  if (!href) return "";
  return approvedProductHosts.includes(new URL(href).hostname) ? href : "";
}

/**
 * Identifiers shown in the footer: rendered only when set.
 * ABN and ACN must be 11 and 9 digits once spaces are removed, otherwise they are hidden.
 */
export function companyIdentifiers(details = company) {
  const digits = (value) => (typeof value === "string" ? value.replace(/\s+/g, "") : "");
  return [
    /^\d{11}$/.test(digits(details.abn)) && `ABN ${details.abn.trim()}`,
    /^\d{9}$/.test(digits(details.acn)) && `ACN ${details.acn.trim()}`,
  ].filter(Boolean);
}

/** Valid email (simple shape check) or empty string. */
export function safeEmail(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed) ? trimmed : "";
}

export const capabilities = [
  {
    title: "Data engineering",
    icon: Database,
    description:
      "Design and improve data ingestion, integration, transformation and modelling for reliable analytical workloads.",
  },
  {
    title: "Business intelligence & analytics",
    icon: BarChart3,
    description:
      "Build semantic models, reporting and analytical experiences that help teams make informed decisions.",
  },
  {
    title: "Microsoft Fabric & Azure",
    icon: Cloud,
    description:
      "Design and support cloud data platforms using Microsoft technologies, with attention to reliability and maintainability.",
  },
  {
    title: "Architecture & governance",
    icon: Network,
    description:
      "Establish clear data ownership, architecture patterns, quality controls and operating practices.",
  },
  {
    title: "Applied AI & automation",
    icon: BrainCircuit,
    description:
      "Explore targeted automation and AI capabilities with appropriate validation and human oversight.",
  },
  {
    title: "Digital product development",
    icon: Code2,
    description: "Design and develop software products that address real user needs.",
  },
];

export const businessAreas = [
  {
    index: "01",
    name: "Consulting",
    to: "/consulting-services",
    summary: "Enterprise data platforms, analytics and technical delivery.",
  },
  {
    index: "02",
    name: "Digital products",
    to: "/digital-products",
    summary:
      "Purpose-built applications developed through an ongoing product development practice.",
  },
  {
    index: "03",
    name: "AI & innovation",
    to: "/ai-innovation",
    summary: "Applied research into automation, intelligence and responsible AI engineering.",
  },
];

/** Consulting services. Outputs are illustrative, not promised deliverables. */
export const services = [
  {
    title: "Enterprise Data Engineering",
    icon: Database,
    addresses: "Fragmented or unreliable datasets.",
    capabilities:
      "Ingestion, ETL/ELT, integration, orchestration, data quality and dimensional modelling.",
    outputs: "Documented pipelines, curated data layers, validation and monitoring.",
  },
  {
    title: "Microsoft Fabric",
    icon: Layers,
    addresses: "Modernising analytics workloads in a unified platform.",
    capabilities:
      "Lakehouse, Warehouse, OneLake, notebooks, pipelines, semantic models and operational practices.",
    outputs: "Platform designs, implementation patterns and support documentation.",
  },
  {
    title: "Azure Data Solutions",
    icon: Cloud,
    addresses: "Cloud-native data integration and storage.",
    capabilities: "Architecture, integration, workload design and security considerations.",
    outputs: "Solution designs and maintainable integration components.",
  },
  {
    title: "Business Intelligence & Power BI",
    icon: BarChart3,
    addresses: "Inconsistent reporting and decision support.",
    capabilities:
      "Semantic modelling, DAX, dashboards, reporting standards and performance optimisation.",
    outputs: "Reusable semantic models and business-facing reports.",
  },
  {
    title: "Data Architecture",
    icon: Network,
    addresses: "Aligning technical patterns with business requirements.",
    capabilities:
      "Integration patterns, data modelling, target-state design and architectural decisions.",
    outputs: "Architecture diagrams, design records and implementation guidance.",
  },
  {
    title: "Data Governance",
    icon: ShieldCheck,
    addresses: "Improving trust and accountability in data.",
    capabilities: "Ownership, metadata, lineage, data quality and governance responsibilities.",
    outputs: "Governance models, standards and role definitions.",
  },
  {
    title: "Data Platform Operations",
    icon: Server,
    addresses: "Supporting production reliability.",
    capabilities:
      "Monitoring, incident response practices, release management, operational readiness and transition to BAU.",
    outputs: "Runbooks, support processes, monitoring designs and handover criteria.",
  },
  {
    title: "Technology Consulting",
    icon: Compass,
    addresses: "Clarifying scope and technology decisions.",
    capabilities: "Discovery, design assessment, technical advisory and delivery planning.",
    outputs: "Recommendations, options analysis and prioritised next steps.",
  },
];

export const engagementPhases = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We clarify the business problem, the people involved and the constraints before selecting technology.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We agree an architecture and delivery approach that fits the problem and can be supported afterwards.",
  },
  {
    step: "03",
    title: "Delivery",
    description:
      "We build incrementally, with testing and documentation alongside the working solution.",
  },
  {
    step: "04",
    title: "Operational readiness",
    description:
      "We prepare monitoring, runbooks and handover so the solution can be run and improved over time.",
  },
];

export const approach = [
  "Understand the business problem before selecting technology.",
  "Build for reliability, maintainability and clear ownership.",
  "Use evidence, testing and documentation to support decisions.",
  "Treat privacy, security and responsible use of AI as design considerations.",
  "Communicate limitations and trade-offs openly.",
];

export const innovationAreas = [
  {
    title: "AI-enabled applications",
    icon: Cpu,
    description: "Integrating AI into targeted user workflows with clear boundaries.",
  },
  {
    title: "Intelligent automation",
    icon: Workflow,
    description: "Reducing repetitive work while preserving appropriate human decisions.",
  },
  {
    title: "Multi-agent orchestration",
    icon: Bot,
    description: "Exploring coordination of specialised agents, controlled hand-offs and review.",
  },
  {
    title: "Knowledge management",
    icon: Search,
    description: "Making information easier to retrieve, organise and trace.",
  },
  {
    title: "Data-driven intelligence",
    icon: TrendingUp,
    description: "Connecting structured indicators and contextual information.",
  },
  {
    title: "Responsible AI",
    icon: Scale,
    description: "Evaluation, transparency, privacy, security and human oversight.",
  },
];

export const aiPrinciples = [
  "Start with a defined problem.",
  "Use the smallest appropriate solution.",
  "Distinguish facts from model-generated suggestions.",
  "Evaluate failure modes.",
  "Keep sensitive data protected.",
  "Retain human oversight for consequential decisions.",
];

/**
 * Product portfolio.
 * A website link is shown only when the owner enabled it and a public HTTPS check passed
 * (2026-12-16): Identidade Cristã is enabled; Global Insight keeps its card but its link stays
 * hidden (it lands on a sign-in page). Support, privacy and store links stay empty and hidden.
 * No app-store links before public launch.
 */
export const products = [
  {
    id: "identidade-crista",
    name: "Identidade Cristã",
    tagline: "Faith, identity and spiritual growth",
    description:
      "A Christian education and personal reflection platform designed to support structured learning, exploration of biblical principles and ongoing spiritual development. It brings together educational resources and guided self-reflection tools in a digital experience.",
    audience:
      "Individuals, families and Christian communities seeking educational and reflective resources.",
    areas: [
      "Biblical learning",
      "Guided reflection",
      "Personal and spiritual development",
      "Structured educational content",
    ],
    scope:
      "Identidade Cristã provides educational and self-reflection tools. It does not provide medical, psychological or spiritual diagnoses and is not a substitute for qualified professional support.",
    theme: "identidade",
    icon: BookOpen,
    status: "In development",
    websiteUrl: "https://identidadecrista.app.br/",
    supportUrl: "",
    privacyUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
  },
  {
    id: "global-insight",
    name: "Global Insight",
    tagline: "Global events, context and emerging risks",
    description:
      "A data-driven intelligence platform designed to organise information about global events, geopolitical developments, economic indicators and emerging risks, helping users explore context, sources and relationships.",
    audience: "People seeking structured situational awareness and research context.",
    areas: [
      "Event monitoring",
      "Source transparency",
      "Contextual analysis",
      "Risk exploration",
    ],
    scope:
      "Global Insight is for informational and research purposes only. It is not financial advice, not a prediction guarantee and not an emergency alert service.",
    theme: "insight",
    icon: Globe,
    status: "In development",
    websiteUrl: "",
    supportUrl: "",
    privacyUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
  },
];

/** Product links that may be shown: verified https only, empty values dropped. */
export function productLinks(product) {
  return [
    { kind: "website", label: "Visit website", href: approvedProductUrl(product.websiteUrl) },
    { kind: "support", label: "Support", href: safeExternalUrl(product.supportUrl) },
    { kind: "privacy", label: "Privacy policy", href: safeExternalUrl(product.privacyUrl) },
    { kind: "store", label: "App Store", href: safeExternalUrl(product.appStoreUrl) },
    { kind: "store", label: "Google Play", href: safeExternalUrl(product.googlePlayUrl) },
  ].filter((link) => link.href);
}

export const contactCopy = {
  intro:
    "Tell us about your data platform, analytical challenge or technology project. We can discuss the context and a practical next step.",
  channelsPending: "Our online contact channels are being configured.",
  formPrivacyNote:
    "We use the details you submit only to respond to your enquiry. Please do not send passwords, credentials, sensitive personal information or confidential client data.",
  formSuccess: "Your enquiry has been received.",
};
