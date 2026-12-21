"use client";

import { usePathname, useRouter } from "@/i18n/routing";
import { GitHub, LinkedIn, WhatsApp } from "@/icons";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  GitBranch,
  Globe,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const subscribeNoop = () => () => {};

function getShortcutSnapshot(): string | null {
  const ua = navigator.userAgent || "";
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return null;
  return /Mac|Macintosh/i.test(ua) ? "⌘K" : "Ctrl K";
}

function getShortcutServerSnapshot(): string | null {
  return null;
}

interface CommandItem {
  id: string;
  label: string;
  group: "navigation" | "actions" | "links";
  icon: ReactNode;
  shortcut?: string;
  action: () => void;
}

export const CommandPalette = () => {
  const t = useTranslations("commandPalette");
  const tNav = useTranslations("navbar");
  const tA11y = useTranslations("a11y");
  const { resolvedTheme, setTheme } = useTheme();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const shortcutLabel = useSyncExternalStore(
    subscribeNoop,
    getShortcutSnapshot,
    getShortcutServerSnapshot,
  );
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const navigateTo = useCallback(
    (hash: string) => {
      close();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [close],
  );

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: "projects",
        label: t("items.projects"),
        group: "navigation",
        icon: <FolderGit2 className="h-4 w-4" />,
        shortcut: "G P",
        action: () => navigateTo("#projects"),
      },
      {
        id: "stack",
        label: t("items.stack"),
        group: "navigation",
        icon: <Code2 className="h-4 w-4" />,
        shortcut: "G T",
        action: () => navigateTo("#stack"),
      },
      {
        id: "process",
        label: t("items.process"),
        group: "navigation",
        icon: <GitBranch className="h-4 w-4" />,
        shortcut: "G W",
        action: () => navigateTo("#process"),
      },
      {
        id: "contact",
        label: t("items.contact"),
        group: "navigation",
        icon: <Mail className="h-4 w-4" />,
        shortcut: "G C",
        action: () => navigateTo("#contact"),
      },
      {
        id: "copy-email",
        label: copied ? t("items.emailCopied") : t("items.copyEmail"),
        group: "actions",
        icon: copied ? (
          <Check className="h-4 w-4 text-primary" />
        ) : (
          <Copy className="h-4 w-4" />
        ),
        action: async () => {
          try {
            await navigator.clipboard.writeText("yankaikys@gmail.com");
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              close();
            }, 900);
          } catch {
            window.location.href = "mailto:yankaikys@gmail.com";
            close();
          }
        },
      },
      {
        id: "resume",
        label: t("items.resume"),
        group: "actions",
        icon: <FileText className="h-4 w-4" />,
        action: () => {
          const link = document.createElement("a");
          link.href =
            "/Yan Kaiky - Full-Stack Software Engineer - Currículo.pdf";
          link.download =
            "Yan Kaiky - Full-Stack Software Engineer - Currículo.pdf";
          link.click();
          close();
        },
      },
      {
        id: "theme",
        label: t("items.toggleTheme"),
        group: "actions",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          ),
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          close();
        },
      },
      {
        id: "lang",
        label: t("items.switchLang"),
        group: "actions",
        icon: <Globe className="h-4 w-4" />,
        action: () => {
          const nextLocale = locale === "pt-br" ? "en" : "pt-br";
          router.replace(pathname, { locale: nextLocale });
          close();
        },
      },
      {
        id: "github",
        label: "GitHub",
        group: "links",
        icon: <GitHub size="xs" className="h-4 w-4" />,
        action: () => {
          window.open(
            "https://github.com/YanKaiky",
            "_blank",
            "noopener,noreferrer",
          );
          close();
        },
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        group: "links",
        icon: <LinkedIn size="xs" className="h-4 w-4" />,
        action: () => {
          window.open(
            "https://www.linkedin.com/in/yankaiky/",
            "_blank",
            "noopener,noreferrer",
          );
          close();
        },
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        group: "links",
        icon: <WhatsApp size="xs" className="h-4 w-4" />,
        action: () => {
          window.open(
            "https://wa.me/5547999556723?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
            "_blank",
            "noopener,noreferrer",
          );
          close();
        },
      },
    ],
    [
      t,
      copied,
      resolvedTheme,
      locale,
      router,
      pathname,
      navigateTo,
      close,
      setTheme,
    ],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.label.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    }
  };

  const groups: ("navigation" | "actions" | "links")[] = [
    "navigation",
    "actions",
    "links",
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={tA11y("openCommandPalette")}
        className="inline-flex items-center justify-center gap-2 h-11 w-11 md:h-9 md:w-auto md:px-2.5 rounded-md border border-border/80 bg-surface/80 text-xs text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-colors"
      >
        <Terminal
          className="h-4 w-4 md:h-3.5 md:w-3.5 text-primary"
          aria-hidden="true"
        />
        <span className="hidden lg:inline">{tNav("commandHint")}</span>
        {shortcutLabel && (
          <kbd className="hidden md:inline-flex font-mono text-[10px] px-1.5 py-0.5 rounded bg-secondary text-foreground/80 border border-border/80">
            {shortcutLabel}
          </kbd>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tA11y("openCommandPalette")}
          className="fixed inset-0 z-[80] flex items-start justify-center pt-[14vh] px-4 bg-black/60 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="w-full max-w-lg rounded-lg border border-border bg-popover shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search
                className="h-4 w-4 text-muted-foreground shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={t("placeholder")}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-border text-muted-foreground">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  {t("empty")}
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {t(`groups.${group}`)}
                      </p>
                      <ul className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIdx = filtered.findIndex(
                            (f) => f.id === item.id,
                          );
                          const isSelected = flatIdx === selectedIndex;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setSelectedIndex(flatIdx)}
                                onClick={item.action}
                                className={cn(
                                  "flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2.5 text-left text-sm transition-colors",
                                  isSelected
                                    ? "bg-secondary text-foreground"
                                    : "text-muted-foreground hover:text-foreground",
                                )}
                              >
                                <span className="inline-flex items-center gap-2.5">
                                  <span
                                    className={cn(
                                      isSelected
                                        ? "text-primary"
                                        : "text-muted-foreground",
                                    )}
                                  >
                                    {item.icon}
                                  </span>
                                  <span>{item.label}</span>
                                </span>
                                {item.shortcut ? (
                                  <kbd className="font-mono text-[10px] text-muted-foreground">
                                    {item.shortcut}
                                  </kbd>
                                ) : item.group === "links" ? (
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5 text-muted-foreground/70"
                                    aria-hidden="true"
                                  />
                                ) : null}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="border-t border-border bg-secondary/30 px-4 py-2 font-mono text-[11px] text-muted-foreground">
              {t("footerHint")}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
