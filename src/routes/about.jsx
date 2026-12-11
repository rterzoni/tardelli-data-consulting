import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import InfoCard from "@/components/site/InfoCard";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import { company, values } from "@/lib/site-config";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Tardelli Data Consulting" },
      {
        name: "description",
        content:
          "Tardelli is an Australian technology consulting and digital product development company based in Brisbane, working across data engineering, analytics, cloud platforms and applied AI.",
      },
    ],
  }),
  component: AboutPage,
});

const FACTS = [
  { label: "Based in", value: "Brisbane, Queensland, Australia" },
  { label: "Focus", value: "Data, analytics, AI and digital products" },
  { label: "Operating model", value: "Consulting, products and research" },
  { label: "Engagements", value: "Advisory, delivery and product build" },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="An Australian technology company built around data."
        intro={`${company.name} works with organisations that need their data and software to be dependable, not just present. We combine consulting delivery with our own product development.`}
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <SectionHeading eyebrow="Who we are" title="Consulting discipline, product mindset." />
              <div className="mt-5 space-y-4 text-[14px] leading-relaxed text-brand-muted">
                <p>
                  Tardelli was established to close the gap between data strategy and the systems
                  that actually run in production. Much of the industry produces analysis that never
                  reaches a decision, or platforms that cannot be maintained once the project ends.
                  We work to avoid both.
                </p>
                <p>
                  Our teams cover data engineering, business intelligence, cloud platforms,
                  architecture and governance, alongside software engineering and applied AI. That
                  breadth means a single engagement can move from architecture through to a working,
                  supported solution.
                </p>
                <p>
                  We also design and build our own digital products. That work keeps our engineering
                  practice current and holds us to the same standards we apply for clients: clear
                  ownership, measured performance and long-term maintainability.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-brand-line bg-brand-paper p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-navy">
                At a glance
              </p>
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

      <section className="border-y border-brand-line bg-brand-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What we stand for"
            title="Values that shape the work"
            intro="These are the standards we hold ourselves to on every engagement, including the ones nobody sees."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <InfoCard
                key={value.title}
                icon={value.icon}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}