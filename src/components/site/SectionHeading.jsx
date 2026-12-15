export default function SectionHeading({ id, eyebrow, title, intro, align = "left", className = "" }) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-green">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="mt-3 text-[1.6rem] font-semibold leading-[1.18] text-brand-navy sm:text-[2rem]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-[14.5px] leading-relaxed text-brand-muted">{intro}</p>}
    </div>
  );
}