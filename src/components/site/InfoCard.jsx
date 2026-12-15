export default function InfoCard({ icon: Icon, title, description }) {
  return (
    <div className="h-full rounded-xl border border-brand-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-green/35 hover:shadow-[0_24px_48px_-36px_rgba(9,36,62,0.55)]">
      <span aria-hidden="true" className="inline-grid h-11 w-11 place-items-center rounded-lg bg-brand-greenSoft text-brand-green">
        <Icon size={20} strokeWidth={1.7} />
      </span>
      <h3 className="mt-5 text-[14.5px] font-semibold leading-snug text-brand-navy">{title}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-brand-muted">{description}</p>
    </div>
  );
}