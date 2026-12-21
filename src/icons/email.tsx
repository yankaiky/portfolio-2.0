import { cn } from "@/lib/utils";
import { FC } from "react";
import { HiOutlineMail } from "react-icons/hi";

type IEmailProps = {
  size?: "xs" | "sm";
  className?: string;
};

export const Email: FC<IEmailProps> = ({ size = "sm", className }) => {
  return (
    <HiOutlineMail
      aria-hidden="true"
      size={size === "sm" ? 22 : 16}
      className={cn("shrink-0", className)}
    />
  );
};
