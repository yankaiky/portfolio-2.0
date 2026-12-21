"use client";

import { ProjectCard } from "@/components";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";

type FilterId = "all" | "web" | "mobile";

export const Projects = () => {
  const t = useTranslations("projects");
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const projects = [
    {
      index: "01",
      title: "Wide Webs",
      kind: "web" as const,
      role: t("items.widewebs.role"),
      domain: t("items.widewebs.domain"),
      description: t("items.widewebs.description"),
      image: "/projects/widewebs.webp",
      link: "https://widewebs.com.br",
      tags: ["React", "TypeScript", "TailwindCSS", "Vite", "CyberSecurity"],
    },
    {
      index: "02",
      title: "Corretei",
      kind: "mobile" as const,
      role: t("items.corretei.role"),
      domain: t("items.corretei.domain"),
      description: t("items.corretei.description"),
      image: "/projects/corretei.webp",
      link: "https://corretei.net/",
      tags: ["React Native", "Supabase", "Docker", "IA Nativa"],
    },
    {
      index: "03",
      title: "Bora Negócios",
      kind: "mobile" as const,
      role: t("items.boranegocios.role"),
      domain: t("items.boranegocios.domain"),
      description: t("items.boranegocios.description"),
      image: "/projects/boranegocios.webp",
      link: "https://boranegocios.com.br",
      tags: ["Flutter", "NestJS", "Prisma ORM", "PostgreSQL", "Bun"],
    },
    {
      index: "04",
      title: "Bistro Café",
      kind: "web" as const,
      role: t("items.bistrocafe.role"),
      domain: t("items.bistrocafe.domain"),
      description: t("items.bistrocafe.description"),
      image: "/projects/bistro-cafe.webp",
      link: "https://menuplacerestaurant.netlify.app",
      tags: ["React", "Framer Motion", "TailwindCSS"],
    },
  ];

  const filters: { id: FilterId; label: string; count: number }[] = [
    { id: "all", label: t("filters.all"), count: projects.length },
    {
      id: "web",
      label: t("filters.web"),
      count: projects.filter((p) => p.kind === "web").length,
    },
    {
      id: "mobile",
      label: t("filters.mobile"),
      count: projects.filter((p) => p.kind === "mobile").length,
    },
  ];

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.kind === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border/60 py-20 sm:py-24"
    >
      <div className="container-page space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 id="projects-heading" className="section-heading">
              {t("title")}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t("subtitle")}
            </p>
          </div>

          {/* Interactive platform filter */}
          <div
            role="tablist"
            aria-label={t("title")}
            className="grid grid-cols-3 sm:inline-flex items-center gap-1 rounded-md border border-border/80 bg-surface p-1 w-full sm:w-auto"
          >
            {filters.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "relative inline-flex items-center justify-center min-h-[38px] px-2.5 sm:px-3 rounded-sm font-mono text-xs transition-colors whitespace-nowrap",
                    isSelected
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-sm bg-secondary border border-border/80"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{filter.label}</span>
                    <span className="text-[10px] text-primary">
                      {filter.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-border/60">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};
