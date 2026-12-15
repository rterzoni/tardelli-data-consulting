import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms-of-use")({
  // Draft pending legal review: noindex is applied by pageHead (see noindexPaths in site-config.js).
  head: () =>
    pageHead({
      path: "/terms-of-use",
      title: "Terms of Use | Tardelli Data Consulting",
      description:
        "Terms governing use of the Tardelli Data Consulting website and its content.",
    }),
  component: TermsOfUsePage,
});

const SECTIONS = [
  {
    heading: "Overview",
    body: [
      "These terms will govern your use of this website, operated by Tardelli Data Consulting Pty Ltd. By using the site you accept them.",
    ],
  },
  {
    heading: "Website content",
    body: [
      "Content on this site is provided for general information about our company, services and products. It does not constitute professional advice and should not be relied on as such.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The Tardelli name, logo, written content and design of this site are owned by Tardelli Data Consulting Pty Ltd unless otherwise stated, and may not be reproduced without permission.",
    ],
  },
  {
    heading: "Products and third-party links",
    body: [
      "Descriptions of digital products are indicative and may change as those products are developed. Links to third-party sites, including app stores, are provided for convenience and are governed by those providers' own terms.",
    ],
  },
  {
    heading: "Availability",
    body: [
      "We aim to keep this website available and accurate, but we do not warrant that it will be uninterrupted or error free.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "To the extent permitted by law, Tardelli Data Consulting Pty Ltd is not liable for loss arising from reliance on the general information published on this site. Nothing in these terms excludes rights that cannot be excluded under Australian law.",
    ],
  },
  {
    heading: "Governing law",
    body: ["These terms are governed by the laws of Queensland, Australia."],
  },
  {
    heading: "Changes to these terms",
    body: [
      "These terms may be updated as the website develops. The current version will always be published on this page.",
    ],
  },
];

function TermsOfUsePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      intro="The terms that apply to use of this website and its content."
      updated="11 December 2026"
      sections={SECTIONS}
    />
  );
}