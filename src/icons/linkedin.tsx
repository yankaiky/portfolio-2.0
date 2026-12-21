import { cn } from "@/lib/utils";
import { FC } from "react";
import { FaLinkedin } from "react-icons/fa";

type ILinkedInProps = {
  size?: "xs" | "sm";
  className?: string;
};

export const LinkedIn: FC<ILinkedInProps> = ({ size = "sm", className }) => {
  return (
    <FaLinkedin
      aria-hidden="true"
      size={size === "sm" ? 22 : 16}
      className={cn("shrink-0", className)}
    />
  );
};
