import { cn } from "@/lib/utils";
import Link from "next/link";
import { FC, ReactNode } from "react";

type INavLinkProps = {
  href: string;
  onClick?: VoidFunction;
  className?: string;
  children: ReactNode;
};

export const NavLink: FC<INavLinkProps> = ({
  children,
  href,
  onClick,
  className,
}) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center min-h-[44px] md:min-h-[36px] text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-1 md:after:bottom-0.5 after:h-[1.5px] after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full",
        className,
      )}
    >
      {children}
    </Link>
  );
};
