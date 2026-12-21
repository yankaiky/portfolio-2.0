"use client";

import {
  CommandPalette,
  NavLink,
  PopoverMenu,
  ScrollProgress,
  ThemeToggle,
  TranslateButton,
  YanKaiky,
} from "@/components";
import { useTranslations } from "next-intl";

export const Navbar = () => {
  const t = useTranslations("navbar");

  const links = [
    { label: t("projects"), href: "#projects" },
    { label: t("stack"), href: "#stack" },
    { label: t("process"), href: "#process" },
    { label: t("contact"), href: "#contact" },
  ];

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <YanKaiky />

          <div className="hidden md:flex items-center gap-6">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-6">
                {links.map((link) => (
                  <li key={link.href}>
                    <NavLink href={link.href}>{link.label}</NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2 pl-4 border-l border-border/70">
              <CommandPalette />
              <TranslateButton />
              <ThemeToggle />
            </div>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <CommandPalette />
            <PopoverMenu />
          </div>
        </div>
      </header>
    </>
  );
};
