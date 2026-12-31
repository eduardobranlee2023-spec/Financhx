"use client";

type FloatingPathsProps = {
  position: number;
};

function FloatingPaths({ position }: FloatingPathsProps) {
  const paths = Array.from({ length: 18 }, (_, index) => {
    const offset = index * 6;
    const spread = index * 4 * position;

    return {
      id: index,
      d: `M-${380 - spread} -${189 + offset}C-${380 - spread} -${
        189 + offset
      } -${312 - spread} ${216 - offset} ${152 - spread} ${
        343 - offset
      }C${616 - spread} ${470 - offset} ${684 - spread} ${
        875 - offset
      } ${684 - spread} ${875 - offset}`,
      opacity: 0.08 + index * 0.008,
      width: 0.5 + index * 0.025,
    };
  });

  return (
    <svg
      className="h-full w-full text-white"
      viewBox="0 0 696 316"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((path) => (
        <path
          key={path.id}
          d={path.d}
          stroke="currentColor"
          strokeWidth={path.width}
          strokeOpacity={path.opacity}
        />
      ))}
    </svg>
  );
}

export function BackgroundPaths() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-[-8%] animate-background-paths-forward opacity-70">
        <FloatingPaths position={1} />
      </div>
      <div className="absolute inset-[-8%] animate-background-paths-reverse opacity-45">
        <FloatingPaths position={-1} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/10 to-[#050505]/80" />
    </div>
  );
}
