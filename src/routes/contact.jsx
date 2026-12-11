import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import Container from "@/components/site/Container";
import ContactForm from "@/components/site/ContactForm";
import PageHero from "@/components/site/PageHero";
import { company, contactCopy } from "@/lib/site-config";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Tardelli Data Consulting" },
      {
        name: "description",
        content:
          "Contact Tardelli Data Consulting in Brisbane about data platforms, analytics, applied AI or digital product development.",
      },
    ],
  }),
  component: ContactPage,
});

const NEXT_STEPS = [
  "We review your enquiry and confirm it has been received.",
  "We reply to arrange a short conversation about the problem and context.",
  "We outline a clear view of scope, approach and next steps.",
];

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Start a conversation." intro={contactCopy.intro} />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12">
            <div>
              <div className="rounded-xl border border-brand-line bg-brand-paper p-6">
                <span className="inline-grid h-10 w-10 place-items-center rounded-lg bg-white text-brand-green">
                  <MapPin size={18} strokeWidth={1.7} />
                </span>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-navy">
                  Location
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-brand-muted">
                  {company.city}, {company.region}
                  <br />
                  {company.country}
                </p>
                <p className="mt-4 border-t border-brand-line pt-4 text-[12px] leading-relaxed text-brand-muted/85">
                  {contactCopy.detailsPending}
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-brand-line bg-white p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-navy">
                  What happens next
                </p>
                <ol className="mt-4 space-y-3">
                  {NEXT_STEPS.map((step, index) => (
                    <li key={step} className="flex gap-3">
                      <span className="font-heading text-[11px] font-semibold text-brand-gold">
                        0{index + 1}
                      </span>
                      <span className="text-[12.5px] leading-relaxed text-brand-muted">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div>
              <ContactForm />
              <p className="mt-3 text-[11.5px] leading-relaxed text-brand-muted/85">
                {contactCopy.formNote}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}