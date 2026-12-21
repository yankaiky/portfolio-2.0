"use client";

import { ArrowUpRight, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FC } from "react";

const TECH_COLORS: Record<string, string> = {
  React: "#61DAFB",
  "React Native": "#61DAFB",
  TypeScript: "#3178C6",
  TailwindCSS: "#38BDF8",
  Vite: "#F59E0B",
  CyberSecurity: "#E20B00",
  Supabase: "#3ECF8E",
  Docker: "#2496ED",
  "IA Nativa": "#10B981",
  "Native AI": "#10B981",
  Flutter: "#54C5F8",
  NestJS: "#E0234E",
  "Prisma ORM": "#2D3748",
  PostgreSQL: "#4169E1",
  Bun: "#FBF0DF",
  "Framer Motion": "#E11D48",
};

type IProjectCardProps = {
  index: string;
  title: string;
  role: string;
  domain: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
};

export const ProjectCard: FC<IProjectCardProps> = ({
  index,
  title,
  role,
  domain,
  description,
  image,
  link,
  tags,
}) => {
  const t = useTranslations("projects");

  return (
    <article className="py-10 first:pt-0 last:pb-0">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
      >
        {/* Browser-framed screenshot preview */}
        <div className="md:col-span-7 overflow-hidden rounded-lg border border-border/80 bg-surface transition-all duration-200 group-hover:border-primary/45 group-hover:-translate-y-0.5 shadow-sm">
          {/* Minimal URL address bar */}
          <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-secondary/40 px-3.5 py-2 font-mono text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 truncate">
              <Lock
                className="h-3 w-3 text-primary shrink-0"
                aria-hidden="true"
              />
              <span className="truncate">https://{domain}</span>
            </span>
            <span className="text-[10px] text-muted-foreground/70 shrink-0">
              {index}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary/30">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </div>

        {/* Project context */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                {title}
              </h3>
              <span className="font-mono text-xs text-primary/90 shrink-0">
                {role}
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
            {description}
          </p>

          <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
            {tags.map((tag) => {
              const dotColor = TECH_COLORS[tag] ?? "#10B981";
              return (
                <li
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: dotColor }}
                  />
                  <span>{tag}</span>
                </li>
              );
            })}
          </ul>

          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground pt-1">
            <span className="underline underline-offset-4 decoration-border group-hover:decoration-primary transition-colors">
              {t("viewProject")}
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </a>
    </article>
  );
};
