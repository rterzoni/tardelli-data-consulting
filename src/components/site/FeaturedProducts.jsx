import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Container from "@/components/site/Container";
import ProductCard from "@/components/site/ProductCard";
import SectionHeading from "@/components/site/SectionHeading";
import { products } from "@/lib/site-config";

export default function FeaturedProducts() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Digital products"
          title="Beyond consulting."
          intro="Our product development work brings together data, software and applied AI to address distinct user needs. Explore the products currently in development."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} headingLevel="h3" />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/digital-products"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-navy transition-colors hover:text-brand-green"
          >
            View digital products
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}