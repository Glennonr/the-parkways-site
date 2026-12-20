import type { ReactNode } from "react";

type ConstructionDetail = "barricade" | "cones" | "work-zone" | "detour" | "centerline";

export function PosterPage({ title, children, intro, construction }: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  construction?: ConstructionDetail;
}) {
  return (
    <main className="poster-page">
      <div className="poster-shell">
        <div className="poster-masthead" data-construction={construction}>
          <div className="poster-masthead-heading">
            <h1>{title}</h1>
            {construction === "cones" && (
              <div className="construction-cones" aria-hidden="true">
                <span className="construction-cone construction-cone-small"><span className="construction-cone-face" /></span>
                <span className="construction-cone"><span className="construction-cone-face" /></span>
              </div>
            )}
            {construction === "work-zone" && (
              <div className="construction-work-zone" aria-hidden="true">
                <span className="roadwork-sign-bolt roadwork-sign-bolt-top" />
                <span className="construction-work-zone-label">WORK<br />ZONE</span>
                <span className="roadwork-sign-bolt roadwork-sign-bolt-bottom" />
              </div>
            )}
            {construction === "detour" && (
              <div className="construction-detour" aria-hidden="true">
                <span>DETOUR</span>
              </div>
            )}
          </div>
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
