"use client";

import { useTranslations } from "next-intl";

export const Process = () => {
  const t = useTranslations("process");

  const steps = [
    {
      number: "01",
      stage: t("steps.planning.stage"),
      title: t("steps.planning.title"),
      description: t("steps.planning.description"),
    },
    {
      number: "02",
      stage: t("steps.validation.stage"),
      title: t("steps.validation.title"),
      description: t("steps.validation.description"),
    },
    {
      number: "03",
      stage: t("steps.execution.stage"),
      title: t("steps.execution.title"),
      description: t("steps.execution.description"),
    },
    {
      number: "04",
      stage: t("steps.maintenance.stage"),
      title: t("steps.maintenance.title"),
      description: t("steps.maintenance.description"),
    },
  ];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-border/60 py-20 sm:py-24"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2 lg:sticky lg:top-24">
            <h2 id="process-heading" className="section-heading">
              {t("title")}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t("subtitle")}
            </p>
          </div>

          {/* Pipeline timeline */}
          <ol className="lg:col-span-8 relative border-l border-border/80 ml-[7px] pl-6 space-y-6 sm:space-y-8">
            {steps.map((step) => (
              <li
                key={step.number}
                className="group relative rounded-lg border border-border/70 bg-surface/60 p-5 sm:p-6 transition-all duration-200 hover:border-primary/45 hover:bg-surface"
              >
                {/* Commit / stage node on vertical rail */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-border bg-background transition-colors duration-200 group-hover:border-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 transition-colors duration-200 group-hover:bg-primary" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-primary">
                      {step.number}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                  </div>

                  <span className="rounded-sm border border-border/80 bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground group-hover:text-primary group-hover:border-primary/30 transition-colors">
                    {step.stage}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
