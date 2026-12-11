import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import InfoCard from "@/components/site/InfoCard";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import { innovationAreas } from "@/lib/site-config";

export const Route = createFileRoute("/ai-innovation")({
  head: () => ({
    meta: [
      { title: "AI & Innovation | Tardelli Data Consulting" },
      {
        name: "description",
        content:
          "Applied artificial intelligence, intelligent automation, multi-agent orchestration and responsible AI development from Tardelli in Brisbane.",
      },
    ],
  }),
  component: AiInnovationPage,
});

const PRINCIPLES = [
  "Human oversight stays in the workflow wherever an outcome carries real consequence.",
  "Models are evaluated against representative cases before they reach production.",
  "Personal and sensitive information is minimised, protected and never used without a clear basis.",
  "Every AI capability has an owner, a purpose and a way to be switched off.",
];

function AiInnovationPage() {
  return (
    <>
      <PageHero
        eyebrow="AI & innovation"
        title="Intelligence applied where it earns its place."
        intro="We treat artificial intelligence as an engineering discipline. That means defined problems, measured outcomes, visible limits and accountable ownership, rather than novelty for its own sake."
      />

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Focus areas" title="Where we apply AI" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {innovationAreas.map((area) => (
              <InfoCard
                key={area.title}
                icon={area.icon}
                title={area.title}
                description={area.description}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-brand-line bg-brand-paper py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
            <SectionHeading
              eyebrow="Responsible development"
              title="Guardrails before features"
              intro="Capability is not the constraint. Trust is. These are the commitments we hold to when building with AI."
            />
            <ul className="space-y-4">
              {PRINCIPLES.map((principle, index) => (
                <li
                  key={principle}
                  className="flex gap-4 rounded-xl border border-brand-line bg-white p-4"
                >
                  <span className="font-heading text-[11px] font-semibold tracking-[0.16em] text-brand-gold">
                    0{index + 1}
                  </span>
                  <p className="text-[13px] leading-relaxed text-brand-muted">{principle}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}