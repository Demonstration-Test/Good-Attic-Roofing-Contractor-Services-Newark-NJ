"use client";

import { useEffect, useRef } from "react";

export function ChalkLineJourney() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup = () => {};

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapModule, scrollTriggerModule]) => {
        if (disposed || !pathRef.current) return;
        const gsap = gsapModule.gsap;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        const context = gsap.context(() => {
          gsap.fromTo(
            pathRef.current,
            { strokeDashoffset: 1180 },
            {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: {
                trigger: document.body,
                start: "top top",
                end: "bottom bottom",
                scrub: .35,
              },
            },
          );
        });

        cleanup = () => context.revert();
      },
    );

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <svg className="chalk-line-journey" viewBox="0 0 40 1200" aria-hidden="true">
      <path
        ref={pathRef}
        d="M19 0 17 185 24 312 14 455 21 598 16 731 25 872 18 1020 22 1200"
        pathLength="1180"
      />
    </svg>
  );
}
