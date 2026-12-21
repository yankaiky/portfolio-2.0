"use client";

import {
  ClipboardCheck,
  Coffee,
  Compass,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";

export const Process = () => {
  const t = useTranslations("process");

  const steps = [
    {
      number: "01",
      icon: Compass,
      title: t("steps.planning.title"),
      description: t("steps.planning.description"),
    },
    {
      number: "02",
      icon: ClipboardCheck,
      title: t("steps.validation.title"),
      description: t("steps.validation.description"),
    },
    {
      number: "03",
      icon: Cpu,
      title: t("steps.execution.title"),
      description: t("steps.execution.description"),
      hasCoffee: true,
    },
    {
      number: "04",
      icon: ShieldCheck,
      title: t("steps.maintenance.title"),
      description: t("steps.maintenance.description"),
    },
  ];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-border/80 py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="section-eyebrow">{t("eyebrow")}</p>
          <h2 id="process-heading" className="section-heading">
            {t("title")}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className="relative flex flex-col justify-between gap-6 rounded-lg border border-border bg-surface p-6 transition-colors duration-200 hover:border-foreground/25"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {step.number}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary/60 text-foreground">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {step.hasCoffee && (
                  <div className="pt-3 border-t border-border/70 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                    <Coffee className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>{t("coffeeNote")}</span>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
