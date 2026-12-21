"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FC } from "react";

type IProjectCardProps = {
  index: string;
  title: string;
  category: string;
  role: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
};

export const ProjectCard: FC<IProjectCardProps> = ({
  index,
  title,
  category,
  role,
  description,
  image,
  link,
  tags,
}) => {
  const t = useTranslations("projects");

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-lg border border-border bg-surface overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Visual preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-secondary/40">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.025]"
        />
      </div>

      {/* Editorial body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
            <span>
              {index} · {category}
            </span>
            <span className="truncate">{role}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors shrink-0">
              <span>{t("viewProject")}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Stack">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-border/80 bg-secondary/50 px-2 py-0.5 font-mono text-[11px] text-foreground/85"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
};
