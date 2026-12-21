"use client";

import { HardSkills } from "@/components";
import { useTranslations } from "next-intl";

export const Stack = () => {
  const t = useTranslations("stack");

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-border/80 py-20 sm:py-24 lg:py-28 bg-secondary/20"
    >
      <div className="container-page space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="section-eyebrow">{t("eyebrow")}</p>
          <h2 id="stack-heading" className="section-heading">
            {t("title")}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <HardSkills />
      </div>
    </section>
  );
};
