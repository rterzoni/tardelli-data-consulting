import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import { capabilities } from "@/lib/site-config";

/** Home capabilities (V1.1): green line icons in a divided grid, no tiles. */
export default function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="capabilities-title"
          title="From data to dependable decisions."
          intro="A modern data platform should be more than a collection of tools. It should connect business needs, dependable engineering and the operational practices required to keep information useful over time."
        />

        <ul className="mt-10 grid border-t border-brand-line sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="border-b border-brand-line py-7 sm:px-6 sm:[&:nth-child(2n+1)]:pl-0 lg:border-l lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0"
            >
              <div className="flex items-center gap-4">
                <Icon size={40} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-brand-green" />
                <h3 className="font-heading text-[17px] font-bold leading-snug text-brand-navy">{title}</h3>
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-brand-muted">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
