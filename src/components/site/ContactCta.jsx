import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Container from "@/components/site/Container";

export default function ContactCta() {
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-brand-navy px-6 py-12 text-center sm:px-12 sm:py-14">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-brand-gold">
            Start a conversation
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-[1.5rem] font-semibold leading-[1.2] text-white sm:text-[1.9rem]">
            Have a data or technology challenge?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-white/80">
            Tell us what you are trying to achieve, and we can discuss a practical approach.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand-green px-6 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-brand-greenDark"
          >
            Contact Tardelli
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}