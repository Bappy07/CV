import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-navy-50/70 via-white to-white pt-28 sm:pt-32"
    >
      {/* Subtle background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-navy-100/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-slate-100 blur-3xl" />
      </div>

      <div className="section-container relative section-padding !pt-10 sm:!pt-14 lg:!pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="section-label">Welcome</p>
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-600">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {siteConfig.location}
            </p>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
              {siteConfig.name}
            </h1>

            <p className="mt-5 text-lg font-medium text-accent sm:text-xl">
              {siteConfig.title}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {siteConfig.tagline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#about" className="btn-primary">
                View My Profile
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>
              <a
                href={siteConfig.cvPath}
                download
                className="btn-ghost"
                aria-label="Download CV as PDF"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-slate-200/80 pt-8">
              <div>
                <p className="font-serif text-2xl font-semibold text-navy-900">
                  BSc CSE
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Daffodil International University
                </p>
              </div>
              <div className="h-10 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl font-semibold text-navy-900">
                  2026
                </p>
                <p className="mt-1 text-sm text-slate-500">Graduation Year</p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-2xl bg-navy-100/50"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3 shadow-card">
                {siteConfig.profileImage ? (
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={siteConfig.profileImage}
                      alt={`Portrait of ${siteConfig.name}`}
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-b from-navy-50 to-slate-100 px-8 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-navy-200 bg-white font-serif text-4xl font-semibold text-navy-800 shadow-soft">
                      MRB
                    </div>
                    <p className="mt-8 font-serif text-2xl font-semibold text-navy-900">
                      {siteConfig.name}
                    </p>
                    <p className="mt-2 text-sm font-medium tracking-wide text-accent">
                      CSE Graduate
                    </p>
                    <div className="mt-8 h-px w-16 bg-navy-200" aria-hidden="true" />
                    <p className="mt-6 text-xs uppercase tracking-[0.2em] text-slate-500">
                      Dhaka, Bangladesh
                    </p>
                  </div>
                )}
              </div>
              {/* Decorative corner accent */}
              <div
                className="absolute -bottom-3 -right-3 h-24 w-24 rounded-br-2xl border-b-2 border-r-2 border-accent/30"
                aria-hidden="true"
              />
            </div>
            {!siteConfig.profileImage && (
              <p className="mt-4 text-center text-xs text-slate-500">
                Optional profile photo can be added in{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">
                  config/site.ts
                </code>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
