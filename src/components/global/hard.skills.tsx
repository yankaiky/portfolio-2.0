"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useState } from "react";

type LayerId = "client" | "api" | "data" | "cloud";

interface SkillItem {
  name: string;
  color: string;
}

export const HardSkills = () => {
  const t = useTranslations("stack");
  const [hoveredLayer, setHoveredLayer] = useState<LayerId | null>(null);

  const nodes: { id: LayerId; label: string; sub: string }[] = [
    { id: "client", label: t("diagram.client"), sub: t("diagram.clientSub") },
    { id: "api", label: t("diagram.api"), sub: t("diagram.apiSub") },
    { id: "data", label: t("diagram.data"), sub: t("diagram.dataSub") },
    { id: "cloud", label: t("diagram.cloud"), sub: t("diagram.cloudSub") },
  ];

  const rows: { id: LayerId; title: string; skills: SkillItem[] }[] = [
    {
      id: "client",
      title: t("layers.frontend"),
      skills: [
        { name: "React.js", color: "#61DAFB" },
        { name: "Next.js", color: "#A1A1AA" },
        { name: "TypeScript", color: "#3178C6" },
        { name: "Vite", color: "#F59E0B" },
        { name: "TailwindCSS", color: "#38BDF8" },
        { name: "Redux", color: "#764ABC" },
        { name: "GraphQL", color: "#E10098" },
        { name: "Material UI", color: "#007FFF" },
      ],
    },
    {
      id: "api",
      title: t("layers.backend"),
      skills: [
        { name: "Node.js", color: "#5FA04E" },
        { name: "NestJS", color: "#E0234E" },
        { name: "Golang", color: "#00ADD8" },
        { name: "AdonisJS", color: "#5A45FF" },
        { name: "PostgreSQL", color: "#4169E1" },
        { name: "Prisma ORM", color: "#10B981" },
        { name: "Redis", color: "#DC382D" },
        { name: "MySQL", color: "#4479A1" },
        { name: "MongoDB", color: "#47A248" },
        { name: "PHP", color: "#777BB4" },
        { name: "Java", color: "#F89820" },
      ],
    },
    {
      id: "client",
      title: t("layers.mobile"),
      skills: [
        { name: "Flutter", color: "#54C5F8" },
        { name: "React Native", color: "#61DAFB" },
        { name: "Expo", color: "#A1A1AA" },
      ],
    },
    {
      id: "cloud",
      title: t("layers.devops"),
      skills: [
        { name: "Docker", color: "#2496ED" },
        { name: "AWS", color: "#FF9900" },
        { name: "DigitalOcean", color: "#0080FF" },
        { name: "CI/CD", color: "#10B981" },
        { name: "Nginx", color: "#009639" },
        { name: "Apache", color: "#D22128" },
        { name: "Linux", color: "#FCC624" },
        { name: "DNS", color: "#10B981" },
        { name: "Git", color: "#F05032" },
      ],
    },
  ];

  const isRowHighlighted = (rowId: LayerId) => {
    if (!hoveredLayer) return false;
    if (hoveredLayer === "data" && rowId === "api") return true;
    return hoveredLayer === rowId;
  };

  return (
    <div className="space-y-10">
      {/* Live system flow diagram */}
      <div className="rounded-lg border border-border/80 bg-surface/60 p-4 sm:p-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 relative">
          {nodes.map((node, index) => {
            const active =
              hoveredLayer === node.id ||
              (hoveredLayer === "api" && node.id === "data");
            return (
              <div key={node.id} className="relative flex items-center">
                <button
                  type="button"
                  onMouseEnter={() => setHoveredLayer(node.id)}
                  onMouseLeave={() => setHoveredLayer(null)}
                  onFocus={() => setHoveredLayer(node.id)}
                  onBlur={() => setHoveredLayer(null)}
                  className={cn(
                    "w-full rounded-md border px-3.5 py-3 text-left transition-all duration-200 hover:-translate-y-0.5",
                    active
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border/80 bg-background/80 hover:border-primary/50",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-foreground">
                      {node.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        active ? "bg-primary animate-pulse" : "bg-primary/45",
                      )}
                    />
                  </div>
                  <span className="mt-1 block font-mono text-[11px] text-muted-foreground">
                    {node.sub}
                  </span>
                </button>

                {index < nodes.length - 1 && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 8"
                    className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 w-6 h-2 text-primary pointer-events-none"
                  >
                    <line
                      x1="0"
                      y1="4"
                      x2="24"
                      y2="4"
                      stroke="currentColor"
                      strokeOpacity="0.3"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="0"
                      y1="4"
                      x2="24"
                      y2="4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="animate-pulse-dash"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive technology matrix */}
      <dl className="divide-y divide-border/60 border-t border-b border-border/60">
        {rows.map((row) => {
          const highlighted = isRowHighlighted(row.id);
          return (
            <div
              key={row.title}
              onMouseEnter={() => setHoveredLayer(row.id)}
              onMouseLeave={() => setHoveredLayer(null)}
              className={cn(
                "grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-5 md:px-2 md:-mx-2 rounded-md transition-colors duration-200 items-baseline",
                highlighted && "bg-surface/80",
              )}
            >
              <dt
                className={cn(
                  "md:col-span-4 text-sm font-semibold transition-colors",
                  highlighted ? "text-primary" : "text-foreground",
                )}
              >
                {row.title}
              </dt>
              <dd className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap gap-2">
                {row.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 md:gap-1.5 rounded-md border border-border/80 bg-surface px-3 py-2 md:px-2.5 md:py-1 font-mono text-xs text-foreground/90 hover:border-primary/45 transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: skill.color }}
                    />
                    <span className="truncate">{skill.name}</span>
                  </span>
                ))}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
};
