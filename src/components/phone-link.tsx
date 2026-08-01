import type { ReactNode } from "react";

import { siteConfig } from "@/content/site-config";

import { PhoneIcon } from "./icons";

type PhoneLinkProps = {
  className?: string;
  children?: ReactNode;
};

export function PhoneLink({ className, children }: PhoneLinkProps) {
  return (
    <a
      className={className}
      href={siteConfig.phone.href}
      aria-label={`Call ${siteConfig.phone.display}`}
    >
      <PhoneIcon className="icon" />
      <span>{children ?? siteConfig.phone.display}</span>
    </a>
  );
}
