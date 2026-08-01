import { siteConfig } from "@/content/site-config";

import { ClockIcon } from "./icons";

export function BusinessHours({ className = "" }: { className?: string }) {
  return (
    <p className={`business-hours ${className}`.trim()}>
      <ClockIcon className="icon" />
      <span>{siteConfig.hours.display}</span>
    </p>
  );
}
