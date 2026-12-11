export default function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="border-b border-brand-line">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="py-10 sm:py-14">
          {eyebrow && (
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-brand-green">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 max-w-3xl text-[1.85rem] font-semibold leading-[1.12] text-brand-navy sm:text-[2.4rem]">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-brand-muted">{intro}</p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}