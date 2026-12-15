import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";
import ProductCard from "@/components/site/ProductCard";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import { products } from "@/lib/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/digital-products")({
  head: () =>
    pageHead({
      path: "/digital-products",
      title: "Digital Products | Tardelli Data Consulting",
      description:
        "Digital products in development at Tardelli: Identidade Cristã, a Christian education and reflection platform, and Global Insight, a data-driven intelligence platform.",
    }),
  component: DigitalProductsPage,
});

function DigitalProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital products"
        title="Technology built around real needs."
        intro="Tardelli develops digital products that combine software engineering, data and thoughtful user experience. Each product serves a distinct audience and is developed with its own purpose and governance."
      />

      <section aria-labelledby="products" className="py-14 sm:py-20">
        <Container>
          <SectionHeading id="products" eyebrow="Portfolio" title="Products in development" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} detailed headingLevel="h3" />
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
