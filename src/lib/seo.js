import { company, noindexPaths, site, socialImage } from "@/lib/site-config";

/** Absolute canonical URL for a site path ("/" or "/about"). */
export function canonicalUrl(path) {
  return path === "/" ? `${site.origin}/` : `${site.origin}${path}`;
}

/** Absolute URL of the social sharing image on the canonical origin. */
export function socialImageUrl() {
  return `${site.origin}${socialImage.path}`;
}

/**
 * Route head() for a public page: title, description, canonical link and Open Graph tags.
 * Pages listed in noindexPaths also get robots noindex. Hosts other than production get
 * `noindex, nofollow` from the root route (src/lib/indexing.js).
 * Social image: the dedicated 1200 x 630 image, as an absolute production URL.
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
    { property: "og:image", content: socialImageUrl() },
    { property: "og:image:width", content: String(socialImage.width) },
    { property: "og:image:height", content: String(socialImage.height) },
    { property: "og:image:alt", content: socialImage.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: socialImageUrl() },
    { name: "twitter:image:alt", content: socialImage.alt },
  ];
  if (noindexPaths.includes(path)) {
    meta.push({ name: "robots", content: "noindex, follow" });
  }
  return { meta, links: [{ rel: "canonical", href: url }] };
}
