"use client";

import { EngineeringWorkbench, SocialMedias } from "@/components";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

export const Hero = () => {
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      className="relative border-b border-border/80 overflow-hidden"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-35 dark:opacity-25 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      <div className="container-page relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Identity + availability */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-lg sm:rounded-full border border-border bg-surface pl-1.5 pr-3.5 py-1.5 sm:py-1">
                <div className="relative h-6 w-6 overflow-hidden rounded-full border border-border">
                  <Image
                    src="/me.png"
                    alt="Yan Kaiky"
                    fill
                    sizes="24px"
                    className="object-cover"
                    priority
                  />
                </div>
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <span className="text-xs font-medium text-foreground/90">
                  {t("availability")}
                </span>
              </div>
            </div>

            {/* Role + Headline */}
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary font-medium">
                {t("role")}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-foreground leading-[1.08]">
                {t("headline")}
              </h1>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              {t("description")}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 active:scale-[0.98] transition-all group"
              >
                <span>{t("primaryCta")}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="/Yan Kaiky - Full-Stack Software Engineer - Currículo.pdf"
                download="Yan Kaiky - Full-Stack Software Engineer - Currículo.pdf"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-md border border-border bg-surface text-foreground text-sm font-medium hover:bg-secondary/70 hover:border-foreground/25 active:scale-[0.98] transition-all"
              >
                <Download className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <span>{t("resume")}</span>
              </a>
            </div>

            {/* Social links */}
            <div className="pt-2">
              <SocialMedias />
            </div>
          </motion.div>

          {/* Right interactive workbench */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <EngineeringWorkbench />
          </motion.div>
        </div>

        {/* Bottom engineering proof strip */}
        <div className="mt-14 pt-8 border-t border-border/70 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="font-mono text-xs text-muted-foreground">
              {t("metrics.platformsLabel")}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {t("metrics.platforms")}
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-muted-foreground">
              {t("metrics.architectureLabel")}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {t("metrics.architecture")}
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-muted-foreground">
              {t("metrics.coffeeLabel")}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {t("metrics.coffee")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
