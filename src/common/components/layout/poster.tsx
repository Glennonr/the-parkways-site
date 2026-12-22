import type { ReactNode } from "react";

type ConstructionDetail = "barricade" | "cones" | "crew" | "detour" | "centerline";

function TrafficCone() {
  return (
    <svg viewBox="0 0 120 154" fill="var(--construction-orange)">
      <path fill="#383b33" d="M16 129h88l14 12v8q0 4-4 4H6q-4 0-4-4v-8z" />
      <path fill="#21251f" d="M2 142h116v7q0 4-4 4H6q-4 0-4-4z" />
      <ellipse cx="60" cy="132" rx="43" ry="7" fill="#bc4211" />
      <path d="M18 131 52 6q1-4 8-4t8 4l34 125c0 7-84 7-84 0Z" />
      <path fill="#fff9eb" d="M43 39q17 3 34 0l5.7 21q-22.7 4-45.4 0ZM32 80q28 4 56 0l6 22q-34 5-68 0Z" />
      <path fill="#662709" opacity=".19" d="M64 3q3 0 4 3l34 125q0 3-19 4Z" />
      <ellipse cx="60" cy="5" rx="5.5" ry="1.6" fill="#a23d12" />
    </svg>
  );
}

function SideBolts() {
  return (
    <>
      <span className="roadwork-sign-bolt bolt-left" />
      <span className="roadwork-sign-bolt bolt-right" />
    </>
  );
}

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
            {construction === "detour" && (
              <div className="construction-detour" aria-hidden="true">
                <SideBolts />
                <span>DETOUR</span>
              </div>
            )}
            <h1>{title}</h1>
            {intro && <p className="poster-copy">{intro}</p>}
            {construction === "cones" && (
              <div className="construction-cones" aria-hidden="true">
                <TrafficCone />
                <TrafficCone />
              </div>
            )}
          </div>
          {construction === "barricade" && (
            <div className="construction-barricade" aria-hidden="true"><SideBolts /></div>
          )}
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
