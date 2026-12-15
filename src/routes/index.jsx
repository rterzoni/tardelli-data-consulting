import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import Capabilities from "@/components/site/Capabilities";
import BusinessAreas from "@/components/site/BusinessAreas";
import FeaturedProducts from "@/components/site/FeaturedProducts";
import ContactCta from "@/components/site/ContactCta";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "Tardelli Data Consulting | Data Engineering, Analytics & Applied AI",
      description:
        "Tardelli Data Consulting is an Australian technology consultancy and digital product development company in Brisbane, Queensland, working across data platforms, analytics and applied AI.",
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