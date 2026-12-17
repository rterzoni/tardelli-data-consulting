/** Section heading (V1.1): short green rule, optional eyebrow, navy title. */
export default function SectionHeading({ id, eyebrow, title, intro, align = "left", className = "" }) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <span
        aria-hidden="true"
        className={`block h-1 w-14 rounded-full bg-brand-green ${centered ? "mx-auto" : ""}`}
      />
      {eyebrow && (
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-green">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`${eyebrow ? "mt-2" : "mt-4"} font-heading text-[1.7rem] font-bold leading-[1.15] text-brand-navy sm:text-[2.2rem]`}
      >
        {title}
      </h2>
      {intro && <p className="mt-4 text-[15px] leading-relaxed text-brand-muted">{intro}</p>}
    </div>
  );
}
