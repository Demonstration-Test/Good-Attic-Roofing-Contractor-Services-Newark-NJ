import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path d="M4 12h15M14 6l6 6-6 6" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path d="M7.2 3.5 10 8.7 7.8 11c1.2 2.4 2.9 4.1 5.3 5.3l2.3-2.2 5.2 2.8-.8 3.7c-.2.8-.9 1.4-1.8 1.4C9.2 21.5 2.5 14.8 2 6c0-.9.6-1.6 1.4-1.8l3.8-.7Z" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function WarningIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 3 2.6 20h18.8L12 3Z" />
      <path d="M12 9v5M12 17.4v.1" />
    </svg>
  );
}
