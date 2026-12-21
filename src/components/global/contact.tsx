"use client";

import { ContactForm } from "@/components";
import { Email, GitHub, LinkedIn, WhatsApp } from "@/icons";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const DIRECT_EMAIL = "yankaikys@gmail.com";
const WHATSAPP_URL =
  "https://wa.me/5547999556723?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

export const Contact = () => {
  const t = useTranslations("contact");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${DIRECT_EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left direct contact info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 id="contact-heading" className="section-heading">
                {t("title")}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {t("subtitle")}
              </p>
            </div>

            <ul className="divide-y divide-border/60 border-t border-b border-border/60">
              <li className="flex items-center justify-between gap-3 py-3 group">
                <a
                  href={`mailto:${DIRECT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm text-foreground hover:text-primary transition-colors truncate"
                >
                  <Email
                    size="xs"
                    className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors"
                  />
                  <span className="truncate">{DIRECT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-md font-mono text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors shrink-0"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-primary">{t("emailCopied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t("copyEmail")}</span>
                    </>
                  )}
                </button>
              </li>

              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between min-h-[44px] py-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WhatsApp
                      size="xs"
                      className="h-4 w-4 text-muted-foreground/80 group-hover:text-primary transition-colors"
                    />
                    <span>{t("whatsapp")}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>

              <li>
                <a
                  href="https://www.linkedin.com/in/yankaiky/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between min-h-[44px] py-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <LinkedIn
                      size="xs"
                      className="h-4 w-4 text-muted-foreground/80 group-hover:text-primary transition-colors"
                    />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>

              <li>
                <a
                  href="https://github.com/yankaiky"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between min-h-[44px] py-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <GitHub
                      size="xs"
                      className="h-4 w-4 text-muted-foreground/80 group-hover:text-primary transition-colors"
                    />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>

          {/* Right form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};
