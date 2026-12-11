import { Link } from "@tanstack/react-router";
import { company } from "@/lib/site-config";

function Mark() {
  if (company.logoUrl) {
    return (
      <img
        src={company.logoUrl}
        alt=""
        width="36"
        height="36"
        className="h-9 w-9 shrink-0 rounded-[10px] object-contain"
      />
    );
  }
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <rect width="40" height="40" rx="11" fill="#008854" />
      <path
        d="M9.5 30C16 26.5 19 15.5 29.5 10.5"
        fill="none"
        stroke="#EFB529"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M29.5 10.5C30.5 20 24.5 28 12.5 30.5"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="29.7" cy="10.7" r="2.4" fill="#FFFFFF" />
    </svg>
  );
}

export default function Logo({ light = false, className = "" }) {
  return (
    <Link
      to="/"
      aria-label={`${company.shortName} — home`}
      className={`flex items-center gap-2.5 ${className}`}
    >
      <Mark />
      <span className="flex flex-col">
        <span
          className={`text-[21px] font-semibold leading-none ${light ? "text-white" : "text-brand-navy"}`}
        >
          {company.shortName}
        </span>
        <span
          className={`mt-1.5 text-[9px] font-medium uppercase leading-none tracking-[0.24em] ${
            light ? "text-white/55" : "text-brand-muted"
          }`}
        >
          {company.descriptor}
        </span>
      </span>
    </Link>
  );
}