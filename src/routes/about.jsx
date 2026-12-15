import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import { approach, company } from "@/lib/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      path: "/about",
      title: "About | Tardelli Data Consulting",
      description:
        "Tardelli Data Consulting Pty Ltd is a director-led Australian technology business in Brisbane specialising in data engineering, analytics, cloud data platforms and business intelligence.",
    }),
  component: AboutPage,
});

const FACTS = [
  { label: "Legal name", value: company.name },
  { label: "Based in", value: company.location },
  { label: "Focus", value: "Data engineering, analytics, cloud data platforms and BI" },
  { label: "Areas of work", value: "Consulting, digital products, AI & innovation" },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="An Australian technology company built around data."
        intro="Based in Brisbane, Tardelli combines hands-on technology consulting with a product development mindset."
      />

      <section aria-labelledby="who-we-are" className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <SectionHeading id="who-we-are" eyebrow="Who we are" title="Director-led, hands-on and practical." />
              <div className="mt-5 space-y-4 text-[14px] leading-relaxed text-brand-muted">
                <p>
                  {company.name} is a director-led Australian technology business specialising in data
                  engineering, analytics, cloud data platforms and business intelligence. Our approach
                  brings together technical delivery, operational reliability and the practical needs
                  of organisations that depend on their data.
                </p>
                <p>
                  Our consulting experience includes enterprise data environments and public-sector
                  technology delivery, where maintainability, accountability and clear ownership
                  matter. We focus on solutions that can be understood, supported and improved after
                  the initial delivery.
                </p>
                <p>
                  Alongside consulting, we develop digital products and explore practical applications
                  of artificial intelligence. This combination helps us continually refine our
                  engineering practices and explore new ways of creating value through technology.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-brand-line bg-brand-paper p-6">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-navy">
                At a glance
              </h2>
              <dl className="mt-5 space-y-4">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="border-b border-brand-line pb-4 last:border-0 last:pb-0">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-brand-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[13.5px] font-medium text-brand-navy">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="our-approach" className="border-y border-brand-line bg-brand-paper py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
            <SectionHeading id="our-approach" eyebrow="How we think" title="Our approach." />
            <ul className="space-y-3">
              {approach.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-brand-line bg-white p-4">
                  <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-green" />
                  <span className="text-[13.5px] leading-relaxed text-brand-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="technical-leadership" className="py-14 sm:py-20">
        <Container>
          <SectionHeading
            id="technical-leadership"
            eyebrow="Leadership"
            title="Technical leadership."
            intro="Tardelli's consulting practice is led by its director, with hands-on experience across data engineering, business intelligence, cloud data platforms and production operations."
          />
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
