import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Twitter } from "lucide-react";
import Container from "@/components/site/Container";
import Logo from "@/components/site/Logo";
import { company, legalLinks, navLinks, social } from "@/lib/site-config";

const socialItems = [
  { key: "linkedin", label: "LinkedIn", icon: Linkedin, href: social.linkedin },
  { key: "github", label: "GitHub", icon: Github, href: social.github },
  { key: "x", label: "X", icon: Twitter, href: social.x },
].filter((item) => Boolean(item.href));

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-line bg-white">
      <Container>
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-brand-muted">
              {company.description}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-navy">
              Company
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[13px] text-brand-muted transition-colors hover:text-brand-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-navy">
              Legal
            </p>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[13px] text-brand-muted transition-colors hover:text-brand-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {socialItems.length > 0 && (
              <div className="mt-5 flex items-center gap-2">
                {socialItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={item.label}
                    className="grid h-8 w-8 place-items-center rounded-md border border-brand-line text-brand-muted transition-colors hover:border-brand-green/40 hover:text-brand-green"
                  >
                    <item.icon size={15} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-brand-line py-6 text-[12px] text-brand-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p className="text-brand-muted/85">
            {company.city}, {company.region}, {company.country}
          </p>
        </div>
      </Container>
    </footer>
  );
}