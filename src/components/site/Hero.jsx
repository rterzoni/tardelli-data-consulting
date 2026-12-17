import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/lib/site-config";

const GLANCE = ["Director-led", "Brisbane, Queensland", "Consulting · Products · AI"];
const IMG = "/images/v1-1/brisbane-skyline";
const WIDE = (ext) => `${IMG}-960.${ext} 960w, ${IMG}-1440.${ext} 1440w, ${IMG}-1942.${ext} 1942w`;
const NARROW = (ext) => `${IMG}-mobile-480.${ext} 480w, ${IMG}-mobile-768.${ext} 768w`;

/**
 * Home hero (V1.1): full-width evening skyline of Brisbane with a dark left fade.
 * The skyline is decorative (empty alt); the slogan, copy and actions are real HTML.
 * From xl up the image fills the section behind the text; below xl the text sits on navy and
 * a crop that keeps the bridge follows underneath (text never sits on the photo there).
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-[#031C34]">
      {/* Extra fade so the text keeps AA contrast over the image at every lg width. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden bg-[linear-gradient(90deg,#031C34_0%,#031C34_42%,rgba(3,28,52,0.9)_52%,rgba(3,28,52,0)_70%)] xl:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16 xl:pb-24 xl:pt-20">
        <div className="max-w-[40rem]">
          <p className="flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.28em] text-white sm:text-[13px]">
            <span aria-hidden="true" className="h-1 w-12 shrink-0 rounded-full bg-brand-gold" />
            Data · Technology · Innovation
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-heading text-[2.15rem] font-bold leading-[1.08] text-white sm:text-[3rem] xl:text-[3.6rem]"
          >
            <span className="block">Engineering Data.</span>
            <span className="block">Building Intelligence.</span>
            <span className="block text-brand-mint">Creating Solutions.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white sm:text-[16.5px]">
            {company.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/consulting-services"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-greenDark"
            >
              Explore our consulting services
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link
              to="/digital-products"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-brand-navy"
            >
              Discover our digital products
            </Link>
          </div>
          <ul
            aria-label="At a glance"
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-white/90"
          >
            {GLANCE.map((item, index) => (
              <li key={item} className="flex items-center gap-5">
                {index > 0 && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/80" />}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <picture>
        <source media="(min-width: 1280px)" type="image/avif" srcSet={WIDE("avif")} sizes="100vw" />
        <source media="(min-width: 1280px)" type="image/webp" srcSet={WIDE("webp")} sizes="100vw" />
        <source type="image/avif" srcSet={NARROW("avif")} sizes="100vw" />
        <source type="image/webp" srcSet={NARROW("webp")} sizes="100vw" />
        <img
          src={`${IMG}-1440.jpg`}
          alt=""
          width="1440"
          height="600"
          fetchPriority="high"
          decoding="async"
          className="block aspect-[480/289] w-full object-cover xl:absolute xl:inset-0 xl:aspect-auto xl:h-full xl:object-[right_center]"
        />
      </picture>
    </section>
  );
}
