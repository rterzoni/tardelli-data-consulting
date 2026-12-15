import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import InfoCard from "@/components/site/InfoCard";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import { aiPrinciples, innovationAreas } from "@/lib/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ai-innovation")({
  head: () =>
    pageHead({
      path: "/ai-innovation",
      title: "AI & Innovation | Tardelli Data Consulting",
      description:
        "Tardelli's research and development interests in applied AI, intelligent automation, multi-agent orchestration, knowledge management and responsible AI.",
    }),
  component: AiInnovationPage,
});

function AiInnovationPage() {
  return (
    <>
      <PageHero
        eyebrow="AI & innovation"
        title="Applied intelligence, engineered responsibly."
        intro="We explore how artificial intelligence and automation can improve the way people work with information, software and complex processes."
      />

      <section aria-labelledby="focus-areas" className="py-14 sm:py-20">
        <Container>
          <SectionHeading
            id="focus-areas"
            eyebrow="Research and development"
            title="Focus areas"
            intro="These are research and development interests and capabilities. They do not describe commercially available products or internal tooling."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {innovationAreas.map((area) => (
              <li key={area.title}>
                <InfoCard icon={area.icon} title={area.title} description={area.description} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="principles" className="border-y border-brand-line bg-brand-paper py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
            <SectionHeading id="principles" eyebrow="Responsible development" title="Our development principles." />
            <ol className="space-y-3">
              {aiPrinciples.map((principle, index) => (
                <li key={principle} className="flex gap-4 rounded-xl border border-brand-line bg-white p-4">
                  <span aria-hidden="true" className="font-heading text-[11px] font-semibold tracking-[0.16em] text-brand-navy">
                    0{index + 1}
                  </span>
                  <p className="text-[13.5px] leading-relaxed text-brand-muted">{principle}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
