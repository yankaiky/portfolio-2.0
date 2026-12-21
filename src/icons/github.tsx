import { cn } from "@/lib/utils";
import { FC } from "react";
import { FaGithub } from "react-icons/fa";

type IGitHubProps = {
  size?: "xs" | "sm";
  className?: string;
};

export const GitHub: FC<IGitHubProps> = ({ size = "sm", className }) => {
  return (
    <FaGithub
      aria-hidden="true"
      size={size === "sm" ? 22 : 16}
      className={cn("shrink-0", className)}
    />
  );
};
