"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SplineScene } from "@/components/ui/splite";
import type { Application } from "@splinetool/runtime";

const SPLINE_SCENE =
  "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

const subscribeToMotionPreference = (callback: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

const getMotionPreferenceSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function RobotFloat() {
  const containerRef = useRef<HTMLDivElement>(null);
  const splineAppRef = useRef<Application | null>(null);
  const isVisibleRef = useRef(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    () => false
  );
  const [shouldLoadSpline, setShouldLoadSpline] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let loadTimeout: number | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          isVisibleRef.current = true;
          if (splineAppRef.current) {
            if (prefersReducedMotion) splineAppRef.current.stop();
            else splineAppRef.current.play();
          } else if (loadTimeout === undefined) {
            loadTimeout = window.setTimeout(() => {
              loadTimeout = undefined;
              if (isVisibleRef.current) setShouldLoadSpline(true);
            }, 350);
          }
        } else {
          isVisibleRef.current = false;
          if (loadTimeout !== undefined) {
            window.clearTimeout(loadTimeout);
            loadTimeout = undefined;
          }
          splineAppRef.current?.stop();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      if (loadTimeout !== undefined) window.clearTimeout(loadTimeout);
      splineAppRef.current?.stop();
    };
  }, [prefersReducedMotion]);

  const handleSplineLoad = (app: Application) => {
    splineAppRef.current = app;
    if (isVisibleRef.current && !prefersReducedMotion) app.play();
    else app.stop();
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative aspect-square w-[min(88vw,440px)] opacity-50 mix-blend-screen"
    >
      {shouldLoadSpline && (
        <SplineScene
          scene={SPLINE_SCENE}
          onLoad={handleSplineLoad}
          className="pointer-events-none h-full w-full"
        />
      )}
    </div>
  );
}
