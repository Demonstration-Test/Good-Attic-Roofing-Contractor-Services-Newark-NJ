import { WarningIcon } from "./icons";

export function DemoNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={compact ? "demo-notice demo-notice--compact" : "demo-notice"}>
      <WarningIcon className="icon" />
      <p>Demo only — nothing is sent or scheduled.</p>
    </aside>
  );
}
