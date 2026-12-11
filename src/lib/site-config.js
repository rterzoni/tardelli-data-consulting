import {
  Database,
  BarChart3,
  Cloud,
  Network,
  BrainCircuit,
  Code2,
  Server,
  ShieldCheck,
  Workflow,
  Layers,
  Compass,
  BookOpen,
  Globe,
  Cpu,
  Bot,
  Search,
  Scale,
  Sparkles,
  Building2,
  TrendingUp,
  Target,
  Lock,
} from "lucide-react";

/**
 * Centralised company information.
 * Empty values are intentionally hidden across the site until verified.
 */
export const company = {
  name: "Tardelli Data Consulting Pty Ltd",
  shortName: "Tardelli",
  descriptor: "Data Consulting",
  tagline: "Engineering Data. Building Intelligence. Creating Solutions.",
  description:
    "Tardelli is an Australian technology consulting and digital product development company focused on transforming complex challenges into reliable, intelligent and scalable solutions.",
  location: "Brisbane, Queensland, Australia",
  city: "Brisbane",
  region: "Queensland",
  country: "Australia",
  // Swap in the final logo file when available; the built-in mark is used otherwise.
  logoUrl: "",
  // Publish only once verified.
  email: "",
  phone: "",
  abn: "",
  acn: "",
  address: "",
};

export const social = {
  linkedin: "",
  github: "",
  x: "",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Consulting Services", to: "/consulting-services" },
  { label: "Digital Products", to: "/digital-products" },
  { label: "AI & Innovation", to: "/ai-innovation" },
  { label: "Contact", to: "/contact" },
];

export const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Use", to: "/terms-of-use" },
];

export const capabilities = [
  {
    title: "Data Engineering",
    icon: Database,
    description:
      "Pipelines, modelling and integration that turn fragmented sources into trusted, production-grade data.",
  },
  {
    title: "Business Intelligence & Analytics",
    icon: BarChart3,
    description:
      "Semantic models, reporting and analytics that give decision-makers a single, dependable view.",
  },
  {
    title: "Microsoft Fabric & Cloud Platforms",
    icon: Cloud,
    description:
      "Modern data platforms on Microsoft Fabric, Azure and cloud-native services, designed for scale.",
  },
  {
    title: "Data Architecture & Governance",
    icon: Network,
    description:
      "Target-state architecture, standards and stewardship that keep data consistent and documented.",
  },
  {
    title: "Artificial Intelligence & Automation",
    icon: BrainCircuit,
    description:
      "Applied AI and automation that reduce manual effort and embed intelligence into everyday processes.",
  },
  {
    title: "Software & Digital Product Development",
    icon: Code2,
    description:
      "End-to-end delivery of internal tools and commercial products, from discovery through to release.",
  },
];

export const businessAreas = [
  {
    index: "01",
    name: "Tardelli Consulting",
    to: "/consulting-services",
    summary:
      "Enterprise data, analytics and platform consulting for organisations that need dependable delivery.",
    items: ["Data platforms", "Analytics & BI", "Architecture & governance"],
  },
  {
    index: "02",
    name: "Tardelli Digital Products",
    to: "/digital-products",
    summary:
      "Software products designed, engineered and maintained in-house for specific audiences and needs.",
    items: ["Product design", "Application engineering", "Ongoing development"],
  },
  {
    index: "03",
    name: "Tardelli AI & Innovation",
    to: "/ai-innovation",
    summary:
      "Research and development in applied AI, intelligent automation and data-driven intelligence.",
    items: ["Applied AI", "Intelligent automation", "Responsible development"],
  },
];

export const services = [
  {
    title: "Enterprise Data Engineering",
    icon: Database,
    description:
      "Design and delivery of batch and streaming pipelines, ingestion frameworks and dimensional models that make enterprise data usable at scale.",
  },
  {
    title: "Microsoft Fabric",
    icon: Layers,
    description:
      "End-to-end Fabric implementations covering lakehouse architecture, OneLake modelling, pipelines, semantic models and workspace governance.",
  },
  {
    title: "Azure Data Solutions",
    icon: Cloud,
    description:
      "Azure Data Factory, Synapse, Databricks and storage architecture, engineered for reliability, observability and cost efficiency.",
  },
  {
    title: "Business Intelligence and Power BI",
    icon: BarChart3,
    description:
      "Semantic modelling, DAX, report design and BI operating models that turn reporting into a dependable decision tool.",
  },
  {
    title: "Data Architecture",
    icon: Network,
    description:
      "Target-state architecture, integration patterns and platform blueprints aligned to business capability and long-term maintainability.",
  },
  {
    title: "Data Governance",
    icon: ShieldCheck,
    description:
      "Metadata, lineage, data quality, ownership and policy frameworks that make data trustworthy and auditable.",
  },
  {
    title: "Data Platform Operations",
    icon: Server,
    description:
      "Monitoring, release management, performance tuning and support for production data platforms and their consumers.",
  },
  {
    title: "Technology Consulting",
    icon: Compass,
    description:
      "Advisory engagements covering strategy, platform selection, delivery assurance and technical due diligence.",
  },
];

export const innovationAreas = [
  {
    title: "AI-powered applications",
    icon: Cpu,
    description:
      "Product and internal tooling that puts models to work inside real business workflows, with clear guardrails and measurable outcomes.",
  },
  {
    title: "Intelligent automation",
    icon: Workflow,
    description:
      "Automation of repetitive, rules-heavy processes, combining orchestration, document understanding and human review where it matters.",
  },
  {
    title: "Multi-agent AI orchestration",
    icon: Bot,
    description:
      "Patterns for coordinating specialised agents across complex tasks, with traceability, bounded scope and controlled hand-offs.",
  },
  {
    title: "Knowledge management",
    icon: Search,
    description:
      "Retrieval and knowledge systems that make organisational information searchable, current and attributable.",
  },
  {
    title: "Data-driven intelligence",
    icon: TrendingUp,
    description:
      "Analytical products that combine structured indicators with unstructured signals to support situational awareness.",
  },
  {
    title: "Responsible AI development",
    icon: Scale,
    description:
      "Evaluation, privacy, transparency and human oversight built into the way we design and ship AI features.",
  },
];

export const values = [
  {
    title: "Technical excellence",
    icon: Target,
    description:
      "Engineering quality as the baseline: clear architecture, tested delivery and solutions built to be maintained.",
  },
  {
    title: "Integrity",
    icon: Scale,
    description:
      "Honest assessments, including when the right answer is to change direction or do less.",
  },
  {
    title: "Reliability",
    icon: ShieldCheck,
    description:
      "Committing to what we can deliver, communicating early and treating production stability as shared.",
  },
  {
    title: "Continuous innovation",
    icon: Sparkles,
    description:
      "Keeping pace with a fast-moving landscape and applying new capability only where it earns its place.",
  },
  {
    title: "Responsible technology",
    icon: Lock,
    description:
      "Privacy, security and human oversight treated as design considerations, not additions at the end.",
  },
  {
    title: "Long-term value creation",
    icon: Building2,
    description:
      "Building assets an organisation can own, extend and rely on long after an engagement ends.",
  },
];

/**
 * Product portfolio. Website, App Store and Google Play links stay hidden until configured.
 */
export const products = [
  {
    id: "identidade-crista",
    name: "Identidade Cristã",
    tagline: "Faith, identity & reflection",
    description:
      "A digital platform for Christian education, personal reflection, identity and spiritual development, supporting structured study and long-term personal growth.",
    theme: "identidade",
    icon: BookOpen,
    status: "In development",
    websiteUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
  },
  {
    id: "global-insight",
    name: "Global Insight",
    tagline: "Global intelligence & analytics",
    description:
      "A data-driven intelligence platform focused on global events, geopolitical developments, economic indicators and emerging risks, brought into a single analytical view.",
    theme: "insight",
    icon: Globe,
    status: "In development",
    websiteUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
  },
];

export const contactCopy = {
  intro:
    "Tell us about the platform, product or problem you are working on. We will respond with a clear view of how we can help.",
  formNote:
    "Enquiries submitted here are received and reviewed directly by the Tardelli team.",
  detailsPending:
    "Direct contact details and company registration information will be published here once verified.",
};