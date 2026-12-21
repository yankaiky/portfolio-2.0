"use client";

import { Backend, DevOps, Frontend, Mobile } from "@/icons";
import { useTranslations } from "next-intl";

export const HardSkills = () => {
  const t = useTranslations("stack.layers");

  const layers = [
    {
      code: "01",
      title: t("frontend.title"),
      summary: t("frontend.summary"),
      icon: <Frontend />,
      skills: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Vite",
        "TailwindCSS",
        "Redux",
        "GraphQL",
        "Material UI",
      ],
    },
    {
      code: "02",
      title: t("backend.title"),
      summary: t("backend.summary"),
      icon: <Backend />,
      skills: [
        "Node.js",
        "NestJS",
        "Golang",
        "AdonisJS",
        "PostgreSQL",
        "Prisma ORM",
        "Redis",
        "MySQL",
        "MongoDB",
        "PHP",
        "Java",
      ],
    },
    {
      code: "03",
      title: t("mobile.title"),
      summary: t("mobile.summary"),
      icon: <Mobile />,
      skills: ["Flutter", "React Native", "Expo"],
    },
    {
      code: "04",
      title: t("devops.title"),
      summary: t("devops.summary"),
      icon: <DevOps />,
      skills: [
        "Docker",
        "AWS",
        "DigitalOcean",
        "CI/CD",
        "Nginx",
        "Apache",
        "Linux",
        "DNS",
        "Git",
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {layers.map((layer) => (
        <article
          key={layer.code}
          className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-surface p-6 transition-colors duration-200 hover:border-foreground/25"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-secondary/60 text-primary">
                  {layer.icon}
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    Layer {layer.code}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {layer.title}
                  </h3>
                </div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {layer.summary}
            </p>
          </div>

          <ul className="flex flex-wrap gap-1.5" aria-label={layer.title}>
            {layer.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-sm border border-border/80 bg-background px-2.5 py-1 font-mono text-xs text-foreground/90"
              >
                {skill}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
};
