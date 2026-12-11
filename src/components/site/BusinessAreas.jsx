import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import { businessAreas } from "@/lib/site-config";

export default function BusinessAreas() {
  return (
    <section className="border-y border-brand-line bg-brand-paper py-16 sm:py-20">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title="Three areas of practice"
          intro="Consulting, products and innovation operate as connected disciplines. Each can stand alone, and together they compound."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {businessAreas.map((area) => (
            <Link
              key={area.name}
              to={area.to}
              className="group flex flex-col rounded-xl border border-brand-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-green/35 hover:shadow-[0_24px_48px_-36px_rgba(9,36,62,0.55)]"
            >
              <span className="font-heading text-[11px] font-semibold tracking-[0.16em] text-brand-gold">
                {area.index}
              </span>
              <h3 className="mt-4 text-[15.5px] font-semibold text-brand-navy">{area.name}</h3>
              <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-brand-muted">
                {area.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-brand-green">
                Learn more
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}