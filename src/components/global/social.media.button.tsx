import { cn } from "@/lib/utils";
import Link from "next/link";
import { FC, ReactNode } from "react";

type ISocialMediaButtonProps = {
  href: string;
  icon: ReactNode;
  label: string;
  compact?: boolean;
};

export const SocialMediaButton: FC<ISocialMediaButtonProps> = ({
  href,
  icon,
  label,
  compact = false,
}) => {
  return (
    <Link
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      aria-label={label}
      className={cn(
        "inline-flex items-center justify-center rounded-md border border-border/80 bg-surface text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200",
        compact ? "h-10 w-10" : "h-11 w-11",
      )}
    >
      {icon}
    </Link>
  );
};
