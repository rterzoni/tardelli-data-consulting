import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import { capabilities } from "@/lib/site-config";

export default function Capabilities() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Capabilities"
          title="Our core capabilities"
          intro="A single team covering the full path from raw data to working intelligence, so strategy, engineering and delivery stay joined up."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-xl border border-brand-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-green/35 hover:shadow-[0_24px_48px_-36px_rgba(9,36,62,0.55)]"
            >
              <span className="inline-grid h-11 w-11 place-items-center rounded-lg bg-brand-greenSoft text-brand-green">
                <Icon size={20} strokeWidth={1.7} />
              </span>
              <h3 className="mt-5 text-[14.5px] font-semibold leading-snug text-brand-navy">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-brand-muted">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}