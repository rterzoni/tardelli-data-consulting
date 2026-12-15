import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, Mail, MapPin } from "lucide-react";
import Container from "@/components/site/Container";
import ContactForm from "@/components/site/ContactForm";
import PageHero from "@/components/site/PageHero";
import { isContactFormEnabled } from "@/lib/contact-gate";
import { company, contactCopy, safeEmail } from "@/lib/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      path: "/contact",
      title: "Contact | Tardelli Data Consulting",
      description:
        "Contact Tardelli Data Consulting Pty Ltd, Brisbane, Queensland, about data platforms, analytics, applied AI or digital product development.",
    }),
  component: ContactPage,
});

function ContactPage() {
  const email = safeEmail(company.email);
  const formEnabled = isContactFormEnabled();
  const noChannel = !email && !formEnabled;

  return (
    <>
      <PageHero eyebrow="Contact" title="Start a conversation." intro={contactCopy.intro} />

      <section aria-label="Contact details" className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12">
            <div className="rounded-xl border border-brand-line bg-brand-paper p-6">
              <span aria-hidden="true" className="inline-grid h-10 w-10 place-items-center rounded-lg bg-white text-brand-green">
                <MapPin size={18} strokeWidth={1.7} />
              </span>
              <h2 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-navy">
                Company
              </h2>
              <address className="mt-1.5 text-[13.5px] not-italic leading-relaxed text-brand-muted">
                <span className="block font-medium text-brand-navy">{company.name}</span>
                {company.location}
              </address>

              {email && (
                <p className="mt-4 flex items-center gap-2 border-t border-brand-line pt-4 text-[13.5px]">
                  <Mail size={15} aria-hidden="true" className="text-brand-green" />
                  <a href={`mailto:${email}`} className="font-medium text-brand-green hover:text-brand-greenDark">
                    {email}
                  </a>
                </p>
              )}
            </div>

            <div>
              {formEnabled ? (
                <ContactForm />
              ) : (
                <div role="status" className="rounded-xl border border-brand-line bg-white p-6 sm:p-8">
                  <span aria-hidden="true" className="inline-grid h-10 w-10 place-items-center rounded-lg bg-brand-goldSoft text-brand-navy">
                    <Info size={18} strokeWidth={1.7} />
                  </span>
                  <h2 className="mt-4 text-[16px] font-semibold text-brand-navy">
                    {noChannel ? contactCopy.channelsPending : "Online enquiry form unavailable"}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-brand-muted">
                    {noChannel
                      ? "Please check back soon. Contact details will be published on this page once they are ready."
                      : "Please use the email address on this page to get in touch."}{" "}
                    See our <Link to="/privacy-policy" className="text-brand-green underline-offset-2 hover:underline">privacy policy</Link>{" "}
                    for how website information is handled.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
