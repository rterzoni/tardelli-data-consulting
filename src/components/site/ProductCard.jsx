import { ArrowUpRight } from "lucide-react";
import { productLinks } from "@/lib/site-config";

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

/**
 * Product summary card. `detailed` adds audience, focus areas and scope (Digital Products page).
 * Links render only when productLinks() returns a verified https URL; otherwise nothing is promised.
 */
export default function ProductCard({ product, detailed = false, headingLevel = "h3" }) {
  const theme = THEMES[product.theme] || THEMES.insight;
  const Icon = product.icon;
  const Heading = headingLevel;
  const links = productLinks(product);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-brand-line bg-white">
      <div aria-hidden="true" className={`h-[3px] w-full ${theme.bar}`} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span aria-hidden="true" className={`inline-grid h-11 w-11 place-items-center rounded-lg ${theme.tile}`}>
            <Icon size={20} strokeWidth={1.7} />
          </span>
          <span
            className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${theme.chip}`}
          >
            <span className="sr-only">Status: </span>
            {product.status}
          </span>
        </div>

        <Heading lang={product.id === "identidade-crista" ? "pt-BR" : undefined} className="mt-5 text-[16.5px] font-semibold text-brand-navy">
          {product.name}
        </Heading>
        <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.12em] text-brand-muted">
          {product.tagline}
        </p>
        <p className="mt-3 text-[13px] leading-relaxed text-brand-muted">{product.description}</p>

        {detailed && (
          <dl className="mt-5 space-y-4 border-t border-brand-line pt-5 text-[13px] leading-relaxed">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-navy">Audience</dt>
              <dd className="mt-1 text-brand-muted">{product.audience}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-navy">Focus areas</dt>
              <dd className="mt-1 text-brand-muted">
                <ul className="list-disc space-y-0.5 pl-5">
                  {product.areas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-navy">Scope</dt>
              <dd className="mt-1 text-brand-muted">{product.scope}</dd>
            </div>
          </dl>
        )}

        <div className="mt-auto pt-5">
          {links.length > 0 ? (
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {links.map((link) => (
                <li key={`${link.kind}-${link.label}`}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-brand-green transition-colors hover:text-brand-greenDark"
                  >
                    {link.label}
                    <span className="sr-only"> for {product.name} (opens in a new tab)</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[12px] text-brand-muted">Product links will be published when available.</p>
          )}
        </div>
      </div>
    </article>
  );
}
