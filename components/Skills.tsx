import {
  BarChart3,
  BookOpenCheck,
  Clock,
  FileText,
  Globe,
  Keyboard,
  Lightbulb,
  Mail,
  RefreshCw,
  Users,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./Reveal";

const skillIcons: Record<string, React.ElementType> = {
  "Computer Literacy": Keyboard,
  "Digital Documentation": FileText,
  "Data Entry & Information Management": BarChart3,
  "Email & Internet Communication": Mail,
  "Problem-Solving": Lightbulb,
  "Basic Data Analysis": BarChart3,
  "Time Management": Clock,
  "Team Collaboration": Users,
  Adaptability: RefreshCw,
  "Quick Learning": BookOpenCheck,
};

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-white">
      <div className="section-container">
        <Reveal>
          <div className="max-w-2xl">
            <p className="section-label">Skills</p>
            <h2 className="section-heading">Skills &amp; Competencies</h2>
            <p className="section-intro">
              A practical set of skills developed through academic work and
              hands-on projects, with a strong willingness to keep learning.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.skills.professional.map((skill, index) => {
            const Icon = skillIcons[skill.name] || Lightbulb;
            return (
              <Reveal key={skill.name} delay={index * 40}>
                <div className="card-surface group h-full p-6 transition-shadow duration-200 hover:shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-navy-50 text-accent transition-colors duration-200 group-hover:bg-navy-900 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-navy-900">
                        {skill.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={100}>
          <div className="mt-12 rounded-xl border border-slate-200/80 bg-slate-50/70 p-8 sm:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-accent shadow-soft">
                    <Wrench className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-sans text-lg font-semibold text-navy-900">
                    Computer Tools
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {siteConfig.skills.note}
                </p>
              </div>

              <div className="flex-1">
                <ul className="flex flex-wrap gap-3">
                  {siteConfig.skills.tools.map((tool) => (
                    <li key={tool}>
                      <span className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-navy-800 shadow-sm">
                        <Globe
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        {tool}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
