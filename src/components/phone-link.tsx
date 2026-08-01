import type { ReactNode } from "react";

import { siteConfig } from "@/content/site-config";

import { PhoneIcon } from "./icons";

type PhoneLinkProps = {
  className?: string;
  children?: ReactNode;
  ariaLabel?: string;
};

export function PhoneLink({ className, children, ariaLabel }: PhoneLinkProps) {
  return (
    <a
      className={className}
      href={siteConfig.phone.href}
      aria-label={ariaLabel ?? `Call ${siteConfig.phone.display}`}
    >
      <PhoneIcon className="icon" />
      <span>{children ?? siteConfig.phone.display}</span>
    </a>
  );
}
