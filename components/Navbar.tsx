"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const handleNavClick = (href: string) => {
    setOpen(false);
    // Let native anchor behavior work; for smoothness CSS handles it.
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-[0_1px_0_rgba(31,47,71,0.08)] backdrop-blur-sm"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <nav
        className="section-container flex items-center justify-between py-4"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          className="group flex items-center gap-3 text-navy-900"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-navy-900 font-serif text-base font-semibold text-white tracking-wide">
            MB
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-navy-900 sm:block">
            Mahafuzur Rahaman Bappy
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-navy-900 hover:bg-navy-50"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a
              href={siteConfig.cvPath}
              download
              className="inline-flex items-center rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Download CV
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-navy-900 hover:bg-navy-50 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200/80 bg-white md:hidden"
        >
          <ul className="section-container flex flex-col py-4">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block rounded-md px-3 py-3 text-sm font-medium text-slate-700 hover:bg-navy-50 hover:text-navy-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={siteConfig.cvPath}
                download
                className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
