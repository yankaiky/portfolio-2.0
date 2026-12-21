"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { usePathname, useRouter } from "@/i18n/routing";
import { BrazilFlag, USFlag } from "@/icons";
import { useLocale, useTranslations } from "next-intl";

export const TranslateButton = () => {
  const locale = useLocale();
  const t = useTranslations("a11y");
  const router = useRouter();
  const pathname = usePathname();

  const handleLocaleChange = (value: string) => {
    router.replace(pathname, { locale: value });
  };

  return (
    <Select onValueChange={handleLocaleChange} defaultValue={locale}>
      <SelectTrigger
        aria-label={t("selectLanguage")}
        className="h-11 md:h-9 w-[86px] rounded-md border border-border/80 bg-transparent px-2.5 text-xs font-mono font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors focus:ring-1 focus:ring-ring"
      >
        <SelectValue placeholder={locale === "pt-br" ? "PT" : "EN"} />
      </SelectTrigger>

      <SelectContent align="end">
        <SelectGroup>
          <SelectItem value="pt-br">
            <div className="flex items-center gap-2 font-mono text-xs">
              <BrazilFlag />
              <span>PT</span>
            </div>
          </SelectItem>
          <SelectItem value="en">
            <div className="flex items-center gap-2 font-mono text-xs">
              <USFlag />
              <span>EN</span>
            </div>
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
