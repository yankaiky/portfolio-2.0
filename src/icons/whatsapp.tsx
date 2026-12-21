import { cn } from "@/lib/utils";
import { FC } from "react";
import { FaWhatsapp } from "react-icons/fa";

type IWhatsAppProps = {
  size?: "xs" | "sm";
  className?: string;
};

export const WhatsApp: FC<IWhatsAppProps> = ({ size = "sm", className }) => {
  return (
    <FaWhatsapp
      aria-hidden="true"
      size={size === "sm" ? 22 : 16}
      className={cn("shrink-0", className)}
    />
  );
};
