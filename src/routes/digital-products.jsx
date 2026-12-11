import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";
import ProductCard from "@/components/site/ProductCard";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import { products } from "@/lib/site-config";

export const Route = createFileRoute("/digital-products")({
  head: () => ({
    meta: [
      { title: "Digital Products | Tardelli Data Consulting" },
      {
        name: "description",
        content:
          "Digital products designed and engineered by Tardelli: Identidade Cristã for Christian education and reflection, and Global Insight for global intelligence and analytics.",
      },
    ],
  }),
  component: DigitalProductsPage,
});

const PRINCIPLES = [
  {
    title: "Purpose before features",
    description:
      "Each product begins with a defined audience and a specific problem, not a list of capabilities.",
  },
  {
    title: "Built to be maintained",
    description:
      "Clear architecture, sensible dependencies and documentation from the first release onward.",
  },
  {
    title: "Privacy by default",
    description:
      "We collect only what a product needs to work, and treat personal information as a liability to protect.",
  },
];

function DigitalProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital products"
        title="Software we design, build and stand behind."
        intro="Alongside client work, Tardelli develops its own digital products. Each has its own audience, visual identity and roadmap, engineered with the same standards as our consulting delivery."
      />

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Portfolio" title="Our products" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-brand-line bg-brand-paper py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Product principles" title="How we build" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title} className="border-t-2 border-brand-green/70 pt-5">
                <h3 className="text-[14.5px] font-semibold text-brand-navy">{principle.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-brand-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}