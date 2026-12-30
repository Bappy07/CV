import {
  CheckCircle2,
  Clock,
  Eye,
  MessageCircle,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./Reveal";

const icons = [CheckCircle2, Sparkles, RefreshCw, Eye, Clock, MessageCircle];

export function Strengths() {
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <Reveal>
          <div className="max-w-2xl">
            <p className="section-label">Strengths</p>
            <h2 className="section-heading">Personal Strengths</h2>
            <p className="section-intro">
              Qualities I bring to a professional workplace, shaped by academic
              experience and a genuine commitment to growth.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.strengths.map((strength, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={strength.title} delay={index * 50}>
                <div className="flex h-full gap-4 rounded-xl border border-slate-200/80 bg-white p-6">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-navy-50 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-navy-900">
                      {strength.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {strength.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
