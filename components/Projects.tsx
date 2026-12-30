import { BarChart3, Bus, FolderKanban, HeartPulse } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./Reveal";

const projectIcons: Record<string, React.ElementType> = {
  "BUS JATRA": Bus,
  CareSync: HeartPulse,
  CarryBee: BarChart3,
};

export function Projects() {
  return (
    <section id="projects" className="section-padding bg-slate-50/70">
      <div className="section-container">
        <Reveal>
          <div className="max-w-2xl">
            <p className="section-label">Projects</p>
            <h2 className="section-heading">Academic &amp; Practical Projects</h2>
            <p className="section-intro">
              Selected academic projects that helped me build practical
              experience in information management, workflows, and analytical
              thinking.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {siteConfig.projects.map((project, index) => {
            const Icon = projectIcons[project.name] || FolderKanban;
            return (
              <Reveal key={project.name} delay={index * 100}>
                <article className="card-surface group flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-card">
                  <div className="h-1.5 w-full bg-gradient-to-r from-navy-900 via-accent to-navy-300" aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-accent">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="inline-flex rounded-full border border-navy-100 bg-navy-50 px-3 py-1 text-xs font-semibold tracking-wide text-navy-700">
                        {project.type}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-navy-900">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {project.subtitle}
                    </p>

                    <p className="mt-5 flex-1 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>

                    <div className="mt-6 border-t border-slate-200/80 pt-5">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                        Key Areas
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {project.highlights.map((item) => (
                          <li key={item}>
                            <span className="inline-block rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
