import type { ReactNode } from "react";

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="page-intro">
      <div className="page-intro__line" aria-hidden="true" />
      <h1>{title}</h1>
      <div className="page-intro__copy">{children}</div>
    </section>
  );
}
