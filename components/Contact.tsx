import { Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./Reveal";

export function Contact() {
  const mailHref = `mailto:${siteConfig.email}`;
  const telHref = `tel:${siteConfig.phone.replace(/[\s-]/g, "")}`;

  const items = [
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.email,
      href: mailHref,
      external: false,
    },
    {
      icon: Phone,
      label: "Phone",
      value: siteConfig.phoneDisplay,
      href: telHref,
      external: false,
    },
    {
      icon: MapPin,
      label: "Location",
      value: siteConfig.location,
      href: null as string | null,
      external: false,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "LinkedIn Profile",
      href: siteConfig.linkedin,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="section-label">Contact</p>
              <h2 className="section-heading">Get in Touch</h2>
              <p className="section-intro">
                I welcome opportunities to connect with recruiters and
                organizations. Please feel free to reach out for entry-level
                roles or professional inquiries.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a href={mailHref} className="btn-primary">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send an Email
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn Profile
                </a>
              </div>

              <p className="mt-8 text-sm leading-relaxed text-slate-500">
                Contact details can be updated in{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">
                  config/site.ts
                </code>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-surface p-8 sm:p-10">
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-navy-900">
                Contact Information
              </h3>
              <ul className="mt-8 space-y-6">
                {items.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <>
                      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-navy-50 text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-500">
                          {item.label}
                        </p>
                        <p className="mt-1 break-words text-base font-medium text-navy-900">
                          {item.value}
                        </p>
                      </div>
                    </>
                  );

                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="group -m-3 flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-navy-50/60"
                        >
                          {content}
                          {item.external && (
                            <span className="ml-auto mt-1 text-xs font-medium text-slate-400 group-hover:text-accent">
                              Open
                            </span>
                          )}
                        </a>
                      ) : (
                        <div className="flex items-start gap-4">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
