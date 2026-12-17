/**
 * Inner-page hero (V1.1): navy band with the green rule and white title, matching the home
 * hero's typography. The large skyline is reserved for the home page.
 */
export default function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="bg-brand-navy">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="py-12 sm:py-16">
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white sm:text-[12px]">
            <span aria-hidden="true" className="h-1 w-10 shrink-0 rounded-full bg-brand-gold" />
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-[1.95rem] font-bold leading-[1.12] text-white sm:text-[2.6rem]">
            {title}
          </h1>
          {intro && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/90">{intro}</p>}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}
