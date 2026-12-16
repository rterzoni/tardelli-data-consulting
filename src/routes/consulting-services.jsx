import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import { engagementPhases, services } from "@/lib/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/consulting-services")({
  head: () =>
    pageHead({
      path: "/consulting-services",
      title: "Consulting Services | Tardelli Data Consulting",
      description:
        "Enterprise data engineering, Microsoft Fabric, Azure data solutions, Power BI, data architecture, governance, platform operations and technology consulting from Tardelli in Brisbane.",
    }),
  component: ConsultingServicesPage,
});

function ConsultingServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Consulting services"
        title="Reliable data platforms. Practical technology delivery."
        intro="We help organisations design, implement and support the systems that connect data with business decisions."
      />

      <section aria-labelledby="services" className="py-14 sm:py-20">
        <Container>
          <SectionHeading
            id="services"
            eyebrow="Services"
            title="What we work on"
            intro="Typical outputs are illustrative. The scope of any engagement is agreed with you."
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {services.map(({ title, icon: Icon, addresses, capabilities, outputs }) => (
              <li key={title} className="rounded-xl border border-brand-line bg-white p-6">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-greenSoft text-brand-green"
                  >
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <h3 className="text-[15px] font-semibold leading-snug text-brand-navy">{title}</h3>
                </div>
                <dl className="mt-4 space-y-3 text-[13px] leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-navy">
                      What it addresses
                    </dt>
                    <dd className="mt-0.5 text-brand-muted">{addresses}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-navy">
                      Capabilities
                    </dt>
                    <dd className="mt-0.5 text-brand-muted">{capabilities}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-navy">
                      Typical outputs
                    </dt>
                    <dd className="mt-0.5 text-brand-muted">{outputs}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="how-we-work" className="border-y border-brand-line bg-brand-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            id="how-we-work"
            eyebrow="Engagement approach"
            title="How we work"
            intro="A consistent structure, adapted to the size and context of the problem."
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {engagementPhases.map((phase) => (
              <li key={phase.step} className="border-t-2 border-brand-green/70 pt-5">
                <span aria-hidden="true" className="font-heading text-[11px] font-semibold tracking-[0.16em] text-brand-navy">
                  {phase.step}
                </span>
                <h3 className="mt-2.5 text-[14.5px] font-semibold text-brand-navy">{phase.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-brand-muted">{phase.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="experience" className="py-14 sm:py-20">
        <Container>
          <SectionHeading
            id="experience"
            eyebrow="Experience"
            title="Experience across complex environments."
            intro="Our experience includes enterprise and public-sector data environments, where data quality, governance, reliable reporting and sustainable operational practices are essential."
          />
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
