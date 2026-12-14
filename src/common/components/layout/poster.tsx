import type { ReactNode } from "react";

export function PosterPage({ title, children, intro }: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="poster-page">
      <div className="poster-shell">
        <div className="poster-masthead">
          <h1>{title}</h1>
          {intro && <p className="poster-copy">{intro}</p>}
        </div>
        {children}
      </div>
    </main>
  );
}

export function PosterSection({ id, title, action, children }: {
  id: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="poster-section scroll-mt-24" aria-labelledby={`${id}-heading`}>
      <div className="poster-section-heading">
        <h2 id={`${id}-heading`}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
