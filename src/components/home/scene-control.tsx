"use client";

import { useEffect, useRef, useState } from "react";

/** Plays the drawings from the start when they come into view, and lets people pause them. */
export function SceneControl() {
  const button = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const body = button.current?.closest<HTMLElement>(".skill-body");
    if (!body) return;
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && body.dataset.away !== undefined && body.dataset.paused === undefined) {
          body.getAnimations({ subtree: true }).forEach((a) => (a.currentTime = 0));
        }
        if (entry.isIntersecting) delete body.dataset.away;
        else body.dataset.away = "";
      },
      { threshold: 0.15 },
    );
    view.observe(body);
    return () => view.disconnect();
  }, []);

  return (
    <button
      ref={button}
      className="scene-control"
      type="button"
      onClick={(e) => {
        e.currentTarget.closest(".skill-body")?.toggleAttribute("data-paused", !paused);
        setPaused(!paused);
      }}
    >
      {paused ? "Play animation" : "Pause animation"}
    </button>
  );
}
