"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Bot } from "lucide-react";
import { SplineScene } from "@/components/ui/splite";
import type { Application } from "@splinetool/runtime";

const SPLINE_SCENE =
  "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

type NavigatorWithPerformanceHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

const subscribeToMotionPreference = (callback: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

const getStaticFallbackSnapshot = () => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const device = navigator as NavigatorWithPerformanceHints;
  const lowMemory = device.deviceMemory !== undefined && device.deviceMemory <= 2;
  const limitedCpu =
    device.hardwareConcurrency <= 4 &&
    (device.deviceMemory === undefined || device.deviceMemory <= 4);

  return media.matches || lowMemory || limitedCpu || device.connection?.saveData === true;
};

export function RobotFloat() {
  const containerRef = useRef<HTMLDivElement>(null);
  const splineAppRef = useRef<Application | null>(null);
  const isVisibleRef = useRef(false);
  const useStaticFallback = useSyncExternalStore(
    subscribeToMotionPreference,
    getStaticFallbackSnapshot,
    () => false
  );
  const [shouldLoadSpline, setShouldLoadSpline] = useState(false);

  useEffect(() => {
    if (useStaticFallback) return;
    const container = containerRef.current;
    if (!container) return;

    let loadTimeout: number | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          isVisibleRef.current = true;
          if (splineAppRef.current) {
            splineAppRef.current.play();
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
  }, [useStaticFallback]);

  const handleSplineLoad = (app: Application) => {
    splineAppRef.current = app;
    if (isVisibleRef.current) app.play();
    else app.stop();
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[320px] aspect-square"
    >
      <div className="relative h-full w-full rounded-3xl border border-[#292929] bg-[#0A0A0A] overflow-hidden shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
        
        {useStaticFallback ? (
          <div
            role="img"
            aria-label="Ilustración de un robot de Financhx"
            className="flex h-full w-full items-center justify-center bg-[#070708]"
          >
            <Bot className="h-20 w-20 text-[#C5C5C5]" strokeWidth={1.25} />
          </div>
        ) : shouldLoadSpline ? (
          <SplineScene
            scene={SPLINE_SCENE}
            onLoad={handleSplineLoad}
            className="h-full w-full pointer-events-none md:pointer-events-auto"
          />
        ) : (
          <div
            aria-label="Cargando asistente 3D"
            className="flex h-full w-full items-center justify-center bg-[#070708]"
          >
            <span className="size-6 animate-spin rounded-full border-2 border-white/10 border-t-white/60" />
          </div>
        )}
      </div>

      {/* Floating label */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D0D0D] border border-[#292929] text-[10px] font-mono text-[#C5C5C5] whitespace-nowrap shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
        Tu negocio en buenas manos
      </div>
    </div>
  );
}
