import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import Container from "@/components/site/Container";
import Logo from "@/components/site/Logo";
import { navLinks } from "@/lib/site-config";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  // Close the mobile menu on navigation and with the Escape key.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white/90 backdrop-blur">
      <Container>
        <div className="flex h-[70px] items-center justify-between sm:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(item.to) ? "page" : undefined}
                className={`relative py-1 text-[13px] font-medium transition-colors ${
                  isActive(item.to) ? "text-brand-navy" : "text-brand-muted hover:text-brand-navy"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-brand-green transition-transform duration-200 ${
                    isActive(item.to) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-brand-line text-brand-navy transition-colors hover:border-brand-green/40 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </Container>

      {open && (
        <div id="site-mobile-nav" className="border-t border-brand-line bg-white lg:hidden">
          <Container>
            <nav aria-label="Primary (mobile)" className="grid gap-0.5 py-4">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive(item.to) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive(item.to)
                      ? "bg-brand-greenSoft text-brand-green"
                      : "text-brand-muted hover:bg-brand-paper hover:text-brand-navy"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}