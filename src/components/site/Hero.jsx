import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import DataFlowGraphic from "@/components/site/DataFlowGraphic";
import { company } from "@/lib/site-config";

const GLANCE = ["Director-led", "Brisbane, Queensland", "Consulting · Products · AI"];

export default function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto w-full max-w-6xl">
        <div className="relative overflow-hidden rounded-2xl bg-brand-navy">
          <div className="relative z-10 grid gap-10 px-6 pb-6 pt-11 sm:px-10 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-white/70">
                Data · Technology · Innovation
              </p>
              <h1 className="mt-5 text-[2.05rem] font-semibold leading-[1.08] text-white sm:text-[2.85rem] lg:text-[3.3rem]">
                <span className="block">Engineering Data.</span>
                <span className="block">Building Intelligence.</span>
                <span className="block">Creating Solutions.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[14.5px] leading-relaxed text-white/80 sm:text-[15px]">
                {company.description}
              </p>
              <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <Link
                  to="/consulting-services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-brand-greenDark"
                >
                  Explore our consulting services
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  to="/digital-products"
                  className="inline-flex items-center justify-center rounded-lg border border-white/25 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-white/50"
                >
                  Discover our digital products
                </Link>
              </div>
            </div>

            <ul aria-label="At a glance" className="hidden gap-3 border-t border-white/15 pt-5 lg:grid">
              {GLANCE.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[12.5px] text-white/75">
                  <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <DataFlowGraphic className="relative z-0" />
        </div>
      </div>
    </section>
  );
}