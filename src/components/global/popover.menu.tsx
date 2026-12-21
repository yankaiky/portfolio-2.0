"use client";

import { Button, NavLink, ThemeToggle, TranslateButton } from "@/components";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export const PopoverMenu = () => {
  const t = useTranslations("navbar");
  const tA11y = useTranslations("a11y");

  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "#hero", label: t("hero") },
    { href: "#projects", label: t("projects") },
    { href: "#stack", label: t("stack") },
    { href: "#process", label: t("process") },
    { href: "#contact", label: t("contact") },
  ];

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? tA11y("closeMenu") : tA11y("openMenu")}
          className="md:hidden h-11 w-11 rounded-md border border-border/80 text-foreground"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        id="mobile-nav-menu"
        align="end"
        sideOffset={10}
        className="md:hidden z-50 w-[calc(100vw-2.5rem)] max-w-xs p-4 bg-popover/95 backdrop-blur-xl shadow-xl border border-border rounded-lg"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="w-full px-2 rounded-md hover:bg-secondary/60 after:hidden"
            >
              {link.label}
            </NavLink>
          ))}

          <div className="mt-3 pt-3 border-t border-border flex items-center justify-between gap-2">
            <TranslateButton />
            <ThemeToggle />
          </div>
        </nav>
      </PopoverContent>
    </Popover>
  );
};
