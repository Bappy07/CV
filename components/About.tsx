import { GraduationCap, MapPin, Target } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="section-label">About</p>
              <h2 className="section-heading">{siteConfig.about.heading}</h2>
              <div className="mt-8 space-y-5">
                {siteConfig.about.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-base leading-relaxed text-slate-600 sm:text-[1.05rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-surface p-8 sm:p-10">
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-navy-900">
                At a Glance
              </h3>
              <dl className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-navy-50 text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">
                      Education
                    </dt>
                    <dd className="mt-1 text-base font-medium text-navy-900">
                      BSc in Computer Science &amp; Engineering
                    </dd>
                    <dd className="mt-0.5 text-sm text-slate-600">
                      Daffodil International University
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-navy-50 text-accent">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">
                      Location
                    </dt>
                    <dd className="mt-1 text-base font-medium text-navy-900">
                      {siteConfig.location}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-navy-50 text-accent">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">
                      Career Focus
                    </dt>
                    <dd className="mt-1 text-base font-medium text-navy-900">
                      Entry-level professional opportunities
                    </dd>
                    <dd className="mt-0.5 text-sm text-slate-600">
                      Administrative, support, and office roles
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 rounded-lg border border-navy-100 bg-navy-50/50 px-5 py-4">
                <p className="text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-navy-900">Open to work:</span>{" "}
                  Seeking an opportunity to contribute, learn, and grow in a
                  structured professional environment.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
