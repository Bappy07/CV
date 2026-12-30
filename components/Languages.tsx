import { Languages as LanguagesIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./Reveal";

export function Languages() {
  return (
    <section className="section-padding bg-slate-50/70">
      <div className="section-container">
        <Reveal>
          <div className="max-w-2xl">
            <p className="section-label">Languages</p>
            <h2 className="section-heading">Language Proficiency</h2>
            <p className="section-intro">
              Able to communicate clearly and respectfully in everyday and
              professional settings.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 max-w-3xl">
            {siteConfig.languages.map((lang) => (
              <div
                key={lang.name}
                className="card-surface flex items-center gap-5 p-7"
              >
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-navy-900 text-white">
                  <LanguagesIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans text-lg font-semibold text-navy-900">
                    {lang.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{lang.level}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
