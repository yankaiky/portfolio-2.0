"use client";

import { SocialMedias, YanKaiky } from "@/components";
import { ArrowUp, Coffee } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export const Footer = () => {
  const t = useTranslations("footer");
  const tA11y = useTranslations("a11y");

  return (
    <footer className="border-t border-border/80 bg-background py-10">
      <div className="container-page flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <YanKaiky size="sm" />
          <SocialMedias compact />
        </div>

        <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Yan Kaiky. {t("allRightsReserved")}.
          </p>

          <div className="relative flex items-center justify-center sm:justify-end gap-4 w-full sm:w-auto min-h-[36px]">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
              <Coffee className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{t("builtWith")}</span>
            </span>

            <Link
              href="#hero"
              aria-label={tA11y("backToTop")}
              className="absolute right-0 sm:static inline-flex items-center justify-center h-9 w-9 rounded-md border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
