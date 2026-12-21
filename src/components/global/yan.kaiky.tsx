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
      <Image
        src="/me.png"
        alt="Yan Kaiky"
        width={size === "sm" ? 24 : 28}
        height={size === "sm" ? 27 : 31}
        className="shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
        priority={size === "md"}
      />
      <div className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "font-semibold tracking-tight text-foreground",
            size === "sm" ? "text-sm" : "text-[15px]",
          )}
        >
          Yan Kaiky
        </span>
        <span className="font-mono text-xs text-primary font-medium">/dev</span>
      </div>
    </Link>
  );
};
