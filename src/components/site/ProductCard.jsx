import { ArrowUpRight, Smartphone } from "lucide-react";

const THEMES = {
  identidade: {
    bar: "bg-brand-gold",
    tile: "bg-[#3B2E6E]/8 text-[#3B2E6E]",
    chip: "border-[#3B2E6E]/20 bg-[#3B2E6E]/5 text-[#3B2E6E]",
  },
  insight: {
    bar: "bg-brand-green",
    tile: "bg-brand-greenSoft text-brand-green",
    chip: "border-brand-green/25 bg-brand-green/5 text-brand-green",
  },
};

export default function ProductCard({ product }) {
  const theme = THEMES[product.theme] || THEMES.insight;
  const Icon = product.icon;
  const links = [
    product.websiteUrl && { label: "Visit website", href: product.websiteUrl },
    product.appStoreUrl && { label: "App Store", href: product.appStoreUrl },
    product.googlePlayUrl && { label: "Google Play", href: product.googlePlayUrl },
  ].filter(Boolean);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-brand-line bg-white">
      <div className={`h-[3px] w-full ${theme.bar}`} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className={`inline-grid h-11 w-11 place-items-center rounded-lg ${theme.tile}`}>
            <Icon size={20} strokeWidth={1.7} />
          </span>
          <span
            className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${theme.chip}`}
          >
            {product.status}
          </span>
        </div>

        <h3 className="mt-5 text-[16.5px] font-semibold text-brand-navy">{product.name}</h3>
        <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.12em] text-brand-muted/80">
          {product.tagline}
        </p>
        <p className="mt-3 flex-1 text-[13px] leading-relaxed text-brand-muted">
          {product.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          {links.length > 0 ? (
            links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-brand-green transition-colors hover:text-brand-greenDark"
              >
                {link.label === "Visit website" ? (
                  <ArrowUpRight size={14} />
                ) : (
                  <Smartphone size={14} />
                )}
                {link.label}
              </a>
            ))
          ) : (
            <p className="text-[12px] text-brand-muted/75">
              Website and store links will be published when available.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}