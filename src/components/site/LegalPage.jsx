import { AlertTriangle } from "lucide-react";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";

export default function LegalPage({ eyebrow, title, intro, updated, sections }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="flex items-start gap-3 rounded-xl border border-brand-red/25 bg-brand-red/[0.04] p-4">
            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-brand-red" />
            <div>
              <p className="text-[12.5px] font-semibold text-brand-red">Draft pending legal review</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-brand-muted">
                This document is a working draft prepared for the initial version of this website. It
                is not final legal advice and will be reviewed and published once approved.
              </p>
            </div>
          </div>

          <p className="mt-6 text-[12px] uppercase tracking-[0.16em] text-brand-muted">
            Last updated: {updated}
          </p>

          <div className="mt-8 max-w-3xl space-y-8">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-[15px] font-semibold text-brand-navy">{section.heading}</h2>
                <div className="mt-2.5 space-y-2.5">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-[13.5px] leading-relaxed text-brand-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}