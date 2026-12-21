import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

type IYanKaikyProps = {
  size?: "sm" | "md";
};

export const YanKaiky: FC<IYanKaikyProps> = ({ size = "md" }) => {
  return (
    <Link
      href="#hero"
      className="inline-flex items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-full border border-border bg-secondary shrink-0 transition-transform duration-200 group-hover:scale-[1.04]",
          size === "sm" ? "h-7 w-7" : "h-8 w-8",
        )}
      >
        <Image
          src="/me.png"
          alt="Yan Kaiky"
          fill
          sizes="32px"
          className="object-cover"
          priority={size === "md"}
        />
      </div>
      <div className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "font-semibold tracking-tight text-foreground",
            size === "sm" ? "text-sm" : "text-base",
          )}
        >
          Yan Kaiky
        </span>
        <span className="font-mono text-xs text-primary font-medium">
          /dev
        </span>
      </div>
    </Link>
  );
};
