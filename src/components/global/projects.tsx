"use client";

import { ProjectCard } from "@/components";
import { useTranslations } from "next-intl";

export const Projects = () => {
  const t = useTranslations("projects");

  const projects = [
    {
      index: "01",
      title: "Wide Webs",
      category: t("items.widewebs.category"),
      role: t("items.widewebs.role"),
      description: t("items.widewebs.description"),
      image: "/projects/widewebs.webp",
      link: "https://widewebs.com.br",
      tags: ["React", "TypeScript", "TailwindCSS", "Vite"],
    },
    {
      index: "02",
      title: "Corretei",
      category: t("items.corretei.category"),
      role: t("items.corretei.role"),
      description: t("items.corretei.description"),
      image: "/projects/corretei.webp",
      link: "https://corretei.net/",
      tags: ["React Native", "Supabase", "Docker", "Native AI"],
    },
    {
      index: "03",
      title: "Bora Negócios",
      category: t("items.boranegocios.category"),
      role: t("items.boranegocios.role"),
      description: t("items.boranegocios.description"),
      image: "/projects/boranegocios.webp",
      link: "https://boranegocios.com.br",
      tags: ["Flutter", "NestJS", "Prisma ORM", "PostgreSQL", "Bun"],
    },
    {
      index: "04",
      title: "Bistro Café",
      category: t("items.bistrocafe.category"),
      role: t("items.bistrocafe.role"),
      description: t("items.bistrocafe.description"),
      image: "/projects/bistro-cafe.webp",
      link: "https://menuplacerestaurant.netlify.app",
      tags: ["React", "Framer Motion", "TailwindCSS"],
    },
  ];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border/80 py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="section-eyebrow">{t("eyebrow")}</p>
          <h2 id="projects-heading" className="section-heading">
            {t("title")}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};
