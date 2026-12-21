"use client";

import {
  NavLink,
  PopoverMenu,
  ThemeToggle,
  TranslateButton,
  YanKaiky,
} from "@/components";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export const Navbar = () => {
  const t = useTranslations("navbar");

  const links = [
    { label: t("projects"), href: "#projects" },
    { label: t("stack"), href: "#stack" },
    { label: t("process"), href: "#process" },
    { label: t("contact"), href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <YanKaiky />

        <nav aria-label="Primary" className="hidden md:flex items-center">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <TranslateButton />
          <ThemeToggle />
          <Link
            href="#contact"
            className="ml-1 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md bg-foreground text-background text-xs font-semibold tracking-tight hover:opacity-90 active:scale-[0.98] transition-all"
          >
            <span>{t("cta")}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <PopoverMenu />
      </div>
    </header>
  );
};
