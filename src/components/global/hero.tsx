"use client";

import { Email, GitHub, LinkedIn, WhatsApp } from "@/icons";
import { formatInTimeZone } from "date-fns-tz";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/YanKaiky",
    icon: <GitHub size="xs" className="h-3.5 w-3.5" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yankaiky/",
    icon: <LinkedIn size="xs" className="h-3.5 w-3.5" />,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5547999556723?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
    icon: <WhatsApp size="xs" className="h-3.5 w-3.5" />,
  },
  {
    label: "yankaikys@gmail.com",
    href: "mailto:yankaikys@gmail.com",
    icon: <Email size="xs" className="h-3.5 w-3.5" />,
  },
];

const BRAZIL_TZ = "America/Sao_Paulo";

export const Hero = () => {
  const t = useTranslations("hero");
  const [brTime, setBrTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      setBrTime(formatInTimeZone(new Date(), BRAZIL_TZ, "HH:mm"));
    };
    updateClock();
    const interval = setInterval(updateClock, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative border-b border-border/60 overflow-hidden"
    >
      {/* Subtle ambient light behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-ambient"
      />

      <div className="container-page relative z-10 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial copy column */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Live engineering metadata line */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground">
              <span className="text-foreground font-medium">Yan Kaiky</span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <span className="text-primary">{t("role")}</span>
              <span aria-hidden="true" className="hidden sm:inline text-border">
                ·
              </span>
              <span className="w-full sm:w-auto text-muted-foreground/90">
                {t("location")}
                {brTime ? ` · ${brTime} BRT` : ""}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.03em] text-foreground leading-[1.07]">
                {t("headline")}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                {t("description")}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 active:scale-[0.98] transition-all group shadow-sm"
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
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-md border border-border bg-surface/60 text-foreground text-sm font-medium hover:bg-secondary/70 hover:border-foreground/25 active:scale-[0.98] transition-all"
              >
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{t("resume")}</span>
              </a>
            </div>

            {/* Plain text social row + subtle keyboard hint */}
            <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
              <ul className="flex items-center gap-2.5 sm:gap-x-5 sm:gap-y-2 sm:flex-wrap">
                {SOCIAL_LINKS.map((item) => {
                  const isMail = item.href.startsWith("mailto:");
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={isMail ? undefined : "_blank"}
                        rel={isMail ? undefined : "noopener noreferrer"}
                        aria-label={item.label}
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 h-11 w-11 sm:h-auto sm:w-auto sm:min-h-[32px] rounded-md border border-border/80 sm:border-0 bg-surface/60 sm:bg-transparent font-mono text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors group"
                      >
                        <span className="text-foreground/85 sm:text-muted-foreground/80 group-hover:text-primary transition-colors">
                          {item.icon}
                        </span>
                        <span className="hidden sm:inline">{item.label}</span>
                        {!isMail && (
                          <ArrowUpRight
                            className="hidden sm:inline h-3.5 w-3.5 text-primary/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <p className="hidden xl:block font-mono text-[11px] text-muted-foreground/70">
                {t("shortcutHint")}
              </p>
            </div>
          </motion.div>

          {/* Editorial portrait with technical corner ticks */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
            className="lg:col-span-5 mx-auto lg:mx-0 lg:justify-self-end w-full sm:max-w-[360px]"
          >
            <div className="relative p-2 rounded-lg border border-border/70 bg-surface/50">
              {/* Precision corner markers */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-primary rounded-tl-sm"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-primary rounded-tr-sm"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-primary rounded-bl-sm"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-primary rounded-br-sm"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#080808]">
                <Image
                  src="/yan-portrait.webp"
                  alt="Yan Kaiky"
                  fill
                  sizes="(max-width: 1024px) 340px, 360px"
                  className="object-cover object-[50%_18%] scale-[1.12] transition-transform duration-500 ease-out hover:scale-[1.15]"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
