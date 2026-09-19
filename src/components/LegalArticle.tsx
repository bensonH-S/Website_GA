import type { ReactNode } from "react";

export function LegalArticle({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <article className="section-pad bg-[color:var(--color-paper)]">
      <div className="container-site max-w-3xl">
        <h1 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight">
          {title}
        </h1>
        <p className="mt-3 text-sm text-[color:var(--color-muted)]">{updated}</p>
        <div className="legal-prose mt-10">{children}</div>
      </div>
    </article>
  );
}
