import { Link } from "@tanstack/react-router";
import { company } from "@/lib/site-config";

/**
 * The owner-approved horizontal logo (mark + wordmark), linking home.
 * The image itself is decorative (empty alt): the link carries the accessible name.
 * Shown on white surfaces only (header and footer); the trimmed asset has a transparent edge.
 */
export default function Logo({ className = "" }) {
  return (
    <Link
      to="/"
      aria-label={`${company.name}, home`}
      className={`inline-flex shrink-0 items-center rounded-md ${className}`}
    >
      <picture>
        <source srcSet={company.logoWebpUrl} type="image/webp" />
        <img
          src={company.logoUrl}
          alt=""
          width={company.logoWidth}
          height={company.logoHeight}
          decoding="async"
          className="block h-9 w-auto sm:h-11"
        />
      </picture>
    </Link>
  );
}
