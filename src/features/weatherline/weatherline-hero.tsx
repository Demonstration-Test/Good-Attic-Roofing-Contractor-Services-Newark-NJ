"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { getMotionBudget, resolveQualityTier, type QualityTier } from "./quality-tier";
import { ResolvedRoofContour } from "./resolved-roof-contour";

const WeatherlineScene = dynamic(
  () => import("./weatherline-scene").then((module) => module.WeatherlineScene),
  { ssr: false },
);

type NavigatorWithCapabilities = Navigator & {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
};

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function readQualityTier(): QualityTier {
  const capableNavigator = navigator as NavigatorWithCapabilities;

  return resolveQualityTier({
    prefersReducedMotion: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    saveData: capableNavigator.connection?.saveData,
    webglAvailable: supportsWebGL(),
    viewportWidth: window.innerWidth,
    deviceMemory: capableNavigator.deviceMemory,
    hardwareConcurrency: capableNavigator.hardwareConcurrency,
  });
}

export function WeatherlineHero() {
  const [tier, setTier] = useState<QualityTier>("static");

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateTier = () => setTier(readQualityTier());

    updateTier();
    media.addEventListener("change", updateTier);
    window.addEventListener("resize", updateTier, { passive: true });

    return () => {
      media.removeEventListener("change", updateTier);
      window.removeEventListener("resize", updateTier);
    };
  }, []);

  const budget = getMotionBudget(tier);

  return (
    <div className="weatherline-hero" data-quality-tier={tier} aria-hidden="true">
      <ResolvedRoofContour className="weatherline-fallback" />
      {tier !== "static" ? <WeatherlineScene budget={budget} tier={tier} /> : null}
    </div>
  );
}
