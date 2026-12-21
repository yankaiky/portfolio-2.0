import { SocialMediaButton } from "@/components";
import { Email, GitHub, Instagram, LinkedIn, WhatsApp } from "@/icons";
import { cn } from "@/lib/utils";
import { FC } from "react";

type ISocialMediasProps = {
  compact?: boolean;
  className?: string;
};

export const SocialMedias: FC<ISocialMediasProps> = ({
  compact = false,
  className,
}) => {
  const socialMedias = [
    {
      href: "https://github.com/YanKaiky",
      icon: <GitHub size="xs" />,
      label: "GitHub",
    },
    {
      href: "https://www.linkedin.com/in/yankaiky/",
      icon: <LinkedIn size="xs" />,
      label: "LinkedIn",
    },
    {
      href: "https://wa.me/5547999556723?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
      icon: <WhatsApp size="xs" />,
      label: "WhatsApp",
    },
    {
      href: "mailto:yankaikys@gmail.com",
      icon: <Email size="xs" />,
      label: "Email",
    },
    {
      href: "https://www.instagram.com/yan.kaiky_",
      icon: <Instagram size="xs" />,
      label: "Instagram",
    },
  ];

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {socialMedias.map((socialMedia) => (
        <SocialMediaButton
          key={socialMedia.label}
          href={socialMedia.href}
          icon={socialMedia.icon}
          label={socialMedia.label}
          compact={compact}
        />
      ))}
    </div>
  );
};
