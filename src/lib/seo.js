import { company, noindexPaths, site } from "@/lib/site-config";

/** Absolute canonical URL for a site path ("/" or "/about"). */
export function canonicalUrl(path) {
  return path === "/" ? `${site.origin}/` : `${site.origin}${path}`;
}

/**
 * Route head() for a public page: title, description, canonical link and Open Graph tags.
 * Pages listed in noindexPaths also get robots noindex.
 * No og:image until an owner-approved social image exists.
 */
export function pageHead({ path, title, description }) {
  const url = canonicalUrl(path);
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:site_name", content: company.name },
    { property: "og:locale", content: site.locale },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
  if (noindexPaths.includes(path)) {
    meta.push({ name: "robots", content: "noindex, follow" });
  }
  return { meta, links: [{ rel: "canonical", href: url }] };
}
