import { BookOpen, Calendar, GraduationCap, University } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="section-padding bg-slate-50/70">
      <div className="section-container">
        <Reveal>
          <div className="max-w-2xl">
            <p className="section-label">Education</p>
            <h2 className="section-heading">Academic Background</h2>
            <p className="section-intro">
              A foundation in computer science that strengthened my analytical
              thinking, digital skills, and problem-solving abilities.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 max-w-4xl">
            <article className="card-surface relative overflow-hidden p-8 sm:p-10">
              <div
                className="absolute top-0 left-0 h-full w-1.5 bg-navy-900"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex gap-5">
                  <div className="hidden h-14 w-14 flex-none items-center justify-center rounded-xl bg-navy-900 text-white sm:flex">
                    <GraduationCap className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                      Bachelor&apos;s Degree
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-navy-900 sm:text-[1.7rem]">
                      {siteConfig.education.degree}
                    </h3>
                    <div className="mt-4 flex items-center gap-2 text-base text-slate-700">
                      <University
                        className="h-[18px] w-[18px] flex-none text-accent"
                        aria-hidden="true"
                      />
                      <span className="font-medium">
                        {siteConfig.education.institution}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-base text-slate-600">
                      <Calendar
                        className="h-[18px] w-[18px] flex-none text-accent"
                        aria-hidden="true"
                      />
                      <span>
                        {siteConfig.education.note}: {siteConfig.education.year}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-none">
                  <span className="inline-flex items-center gap-2 self-start rounded-full border border-navy-100 bg-navy-50 px-4 py-2 text-sm font-medium text-navy-800">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Class of {siteConfig.education.year}
                  </span>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200/80 pt-6">
                <p className="text-sm leading-relaxed text-slate-600">
                  Coursework and academic projects built a practical foundation
                  in computing, information handling, analytical thinking, and
                  structured problem-solving.
                </p>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
