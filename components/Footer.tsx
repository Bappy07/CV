import { ArrowUp, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const mailHref = `mailto:${siteConfig.email}`;

  return (
    <footer className="border-t border-slate-200/80 bg-navy-950 text-slate-300">
      <div className="section-container py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 font-serif text-base font-semibold text-white">
                MB
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-white">
                  {siteConfig.name}
                </p>
                <p className="text-sm text-slate-400">{siteConfig.location}</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-slate-400">
              &ldquo;{siteConfig.footerQuote}&rdquo;
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/90">
              Quick Links
            </p>
            <ul className="mt-4 space-y-3">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/90">
              Connect
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={mailHref}
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
            </ul>

            <a
              href="#home"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-400">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Built with care in {siteConfig.location}.
          </p>
        </div>
      </div>
    </footer>
  );
}
