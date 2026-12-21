"use client";

import { cn } from "@/lib/utils";
import { Coffee, Terminal } from "lucide-react";
import { useTranslations } from "next-intl";
import { KeyboardEvent, useState } from "react";

type TabId = "architecture" | "delivery" | "profile";

interface CodeLine {
  num: string;
  content: React.ReactNode;
}

const ARCHITECTURE_LINES: CodeLine[] = [
  {
    num: "01",
    content: (
      <>
        <span className="text-primary">export const</span>{" "}
        <span className="text-foreground font-medium">stack</span> = {"{"}
      </>
    ),
  },
  {
    num: "02",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">web:</span> [
        <span className="text-emerald-600 dark:text-emerald-400">&quot;Next.js&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;React&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;TypeScript&quot;</span>],
      </>
    ),
  },
  {
    num: "03",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">mobile:</span> [
        <span className="text-emerald-600 dark:text-emerald-400">&quot;Flutter&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;React Native&quot;</span>],
      </>
    ),
  },
  {
    num: "04",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">api:</span> [
        <span className="text-emerald-600 dark:text-emerald-400">&quot;NestJS&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;Node.js&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;Golang&quot;</span>],
      </>
    ),
  },
  {
    num: "05",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">data:</span> [
        <span className="text-emerald-600 dark:text-emerald-400">&quot;PostgreSQL&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;Prisma&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;Redis&quot;</span>],
      </>
    ),
  },
  {
    num: "06",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">infra:</span> [
        <span className="text-emerald-600 dark:text-emerald-400">&quot;Docker&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;AWS&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;CI/CD&quot;</span>],
      </>
    ),
  },
  {
    num: "07",
    content: (
      <>
        {"}"} <span className="text-primary">as const</span>;
      </>
    ),
  },
  {
    num: "08",
    content: <span className="text-muted-foreground/70">{"//"} clean contracts, zero guesswork</span>,
  },
];

const DELIVERY_LINES: CodeLine[] = [
  {
    num: "01",
    content: (
      <>
        <span className="text-primary">$</span>{" "}
        <span className="text-foreground">bun run typecheck && bun run test</span>
      </>
    ),
  },
  {
    num: "02",
    content: (
      <span className="text-emerald-600 dark:text-emerald-400">
        ✓ strict TypeScript · 0 errors
      </span>
    ),
  },
  {
    num: "03",
    content: (
      <span className="text-emerald-600 dark:text-emerald-400">
        ✓ API contracts &amp; integration suite passed
      </span>
    ),
  },
  {
    num: "04",
    content: (
      <>
        <span className="text-primary">$</span>{" "}
        <span className="text-foreground">docker build --target=production .</span>
      </>
    ),
  },
  {
    num: "05",
    content: (
      <span className="text-muted-foreground">
        → multi-stage image optimized (94 MB)
      </span>
    ),
  },
  {
    num: "06",
    content: (
      <>
        <span className="text-primary">$</span>{" "}
        <span className="text-foreground">deploy --env production --zero-downtime</span>
      </>
    ),
  },
  {
    num: "07",
    content: (
      <span className="text-emerald-600 dark:text-emerald-400">
        ✓ live · p95 latency 42ms · health 200 OK
      </span>
    ),
  },
  {
    num: "08",
    content: <span className="text-muted-foreground/70">{"#"} observability &amp; audit logs active</span>,
  },
];

const PROFILE_LINES: CodeLine[] = [
  { num: "01", content: "{" },
  {
    num: "02",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">&quot;engineer&quot;:</span>{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;Yan Kaiky&quot;</span>,
      </>
    ),
  },
  {
    num: "03",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">&quot;focus&quot;:</span>{" "}
        <span className="text-emerald-600 dark:text-emerald-400">
          &quot;SaaS, Web Apps &amp; Mobile&quot;
        </span>
        ,
      </>
    ),
  },
  {
    num: "04",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">&quot;languages&quot;:</span> [
        <span className="text-emerald-600 dark:text-emerald-400">&quot;pt-BR&quot;</span>,{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;en&quot;</span>],
      </>
    ),
  },
  {
    num: "05",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">&quot;availability&quot;:</span>{" "}
        <span className="text-amber-600 dark:text-amber-400">true</span>,
      </>
    ),
  },
  {
    num: "06",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">&quot;fuel&quot;:</span>{" "}
        <span className="text-emerald-600 dark:text-emerald-400">&quot;specialty coffee&quot;</span>,
      </>
    ),
  },
  {
    num: "07",
    content: (
      <>
        {"  "}
        <span className="text-muted-foreground">&quot;mindset&quot;:</span>{" "}
        <span className="text-emerald-600 dark:text-emerald-400">
          &quot;Build products, not features.&quot;
        </span>
      </>
    ),
  },
  { num: "08", content: "}" },
];

export const EngineeringWorkbench = () => {
  const t = useTranslations("hero.workbench");
  const [activeTab, setActiveTab] = useState<TabId>("architecture");

  const tabs: { id: TabId; label: string; lines: CodeLine[] }[] = [
    { id: "architecture", label: t("tabArchitecture"), lines: ARCHITECTURE_LINES },
    { id: "delivery", label: t("tabDelivery"), lines: DELIVERY_LINES },
    { id: "profile", label: t("tabProfile"), lines: PROFILE_LINES },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveTab(tabs[(index + 1) % tabs.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab(tabs[(index - 1 + tabs.length) % tabs.length].id);
    }
  };

  return (
    <div className="w-full rounded-lg border border-border bg-surface shadow-sm overflow-hidden">
      {/* Top chrome bar */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-secondary/40 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>yankaiky.dev</span>
        </div>

        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="hidden sm:inline">{t("status")}</span>
        </div>
      </div>

      {/* File tabs */}
      <div
        role="tablist"
        aria-label="Engineering workspace files"
        className="flex items-center border-b border-border bg-background/60 overflow-x-auto"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              id={`tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                "relative min-h-[40px] px-3.5 font-mono text-xs whitespace-nowrap transition-colors border-r border-border/60",
                isSelected
                  ? "bg-surface text-foreground font-medium after:content-[''] after:absolute after:inset-x-0 after:top-0 after:h-[2px] after:bg-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/40",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Code viewport */}
      <div
        role="tabpanel"
        id={`panel-${currentTab.id}`}
        aria-labelledby={`tab-${currentTab.id}`}
        className="p-4 sm:p-5 font-mono text-[12px] sm:text-[13px] leading-6 overflow-x-auto min-h-[244px]"
      >
        <ol className="space-y-0.5">
          {currentTab.lines.map((line) => (
            <li key={line.num} className="flex gap-4">
              <span
                className="select-none text-muted-foreground/45 w-5 text-right shrink-0"
                aria-hidden="true"
              >
                {line.num}
              </span>
              <code className="whitespace-pre text-foreground/90">
                {line.content}
              </code>
            </li>
          ))}
        </ol>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between border-t border-border bg-secondary/30 px-4 py-2 font-mono text-[11px] text-muted-foreground">
        <span>UTF-8 · Strict TS</span>
        <span className="inline-flex items-center gap-1.5">
          <Coffee className="h-3 w-3 text-primary" aria-hidden="true" />
          <span>main</span>
        </span>
      </div>
    </div>
  );
};
