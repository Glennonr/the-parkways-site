"use client";

import { useEffect, useRef, useState } from "react";

const taglines = [
  "South Jersey Rock and Roll, playing songs that we know you know.",
  "Expect delays.",
  "Fresh pavement. Familiar songs",
  "Detour via the dance floor.",
  "Road work next 3 hours.",
  "Speed limit 120 BPM.",
];

export default function RotatingTagline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const hovering = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const interval = window.setInterval(() => {
      if (paused || hovering.current || reducedMotion.matches || document.hidden) return;

      setActiveIndex(index => (index + 1) % taglines.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [paused]);

  return (
    <div className="mt-3 max-w-[32ch] text-xl leading-tight tracking-normal md:text-2xl">
      <span className="sr-only">{taglines[0]}</span>
      <button
        type="button"
        className="rotating-tagline w-full"
        aria-label={paused ? "Resume tagline rotation" : "Pause tagline rotation"}
        title={paused ? "Resume rotating tagline" : "Pause rotating tagline"}
        onClick={() => setPaused(value => !value)}
        onPointerEnter={() => { hovering.current = true; }}
        onPointerLeave={() => { hovering.current = false; }}
      >
        {taglines.map((tagline, index) => (
          <span key={tagline} className="rotating-tagline-line" aria-hidden="true" data-active={index === activeIndex}>
            {tagline}
          </span>
        ))}
      </button>
    </div>
  );
}
