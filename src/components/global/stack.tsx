"use client";

import { HardSkills } from "@/components";
import { useTranslations } from "next-intl";

export const Stack = () => {
  const t = useTranslations("stack");

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-border/60 py-20 sm:py-24"
    >
      <div className="container-page space-y-10">
        <div className="max-w-xl space-y-2">
          <h2 id="stack-heading" className="section-heading">
            {t("title")}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <HardSkills />
      </div>
    </section>
  );
};
