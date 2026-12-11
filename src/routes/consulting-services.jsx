import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import InfoCard from "@/components/site/InfoCard";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import { services } from "@/lib/site-config";

export const Route = createFileRoute("/consulting-services")({
  head: () => ({
    meta: [
      { title: "Consulting Services | Tardelli Data Consulting" },
      {
        name: "description",
        content:
          "Data engineering, Microsoft Fabric, Azure, Power BI, data architecture, governance and platform operations delivered by Tardelli in Brisbane.",
      },
    ],
  }),
  component: ConsultingServicesPage,
});

const ENGAGEMENT = [
  {
    step: "01",
    title: "Understand",
    description:
      "We start with the decision you need to support and the constraints around it, not with a product to install.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Architecture, delivery approach and success measures agreed in writing before build begins.",
  },
  {
    step: "03",
    title: "Deliver",
    description:
      "Incremental, tested delivery with working software and data available early and often.",
  },
  {
    step: "04",
    title: "Sustain",
    description:
      "Documentation, handover and optional ongoing support so the capability stays in your hands.",
  },
];

function ConsultingServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Consulting services"
        title="Data platforms and analytics, engineered to last."
        intro="We design, build and support the data foundations organisations depend on, from ingestion and modelling through to the reports people actually use."
      />

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Services" title="What we deliver" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <InfoCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-brand-line bg-brand-paper py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Engagement approach"
            title="How we work"
            intro="A consistent structure, adapted to the size of the problem."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT.map((phase) => (
              <div key={phase.step} className="border-t-2 border-brand-green/70 pt-5">
                <span className="font-heading text-[11px] font-semibold tracking-[0.16em] text-brand-gold">
                  {phase.step}
                </span>
                <h3 className="mt-2.5 text-[14.5px] font-semibold text-brand-navy">{phase.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-brand-muted">
                  {phase.description}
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