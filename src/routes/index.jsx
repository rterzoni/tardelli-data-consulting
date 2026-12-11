import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import Capabilities from "@/components/site/Capabilities";
import BusinessAreas from "@/components/site/BusinessAreas";
import FeaturedProducts from "@/components/site/FeaturedProducts";
import ContactCta from "@/components/site/ContactCta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tardelli Data Consulting | Data Engineering, Analytics & AI" },
      {
        name: "description",
        content:
          "Tardelli is an Australian technology consulting and digital product development company in Brisbane, engineering data platforms, analytics and applied AI.",
      },
      { property: "og:title", content: "Tardelli Data Consulting" },
      {
        property: "og:description",
        content:
          "Engineering Data. Building Intelligence. Creating Solutions. Data platforms, analytics and applied AI from Brisbane, Australia.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <BusinessAreas />
      <FeaturedProducts />
      <ContactCta />
    </>
  );
}