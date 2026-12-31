type FloatingPathsProps = {
  position: number;
};

function FloatingPaths({ position }: FloatingPathsProps) {
  const paths = Array.from({ length: 18 }, (_, index) => {
    const offset = index * 16;
    const spread = index * 12 * position;

    return {
      id: index,
      d: `M-${220 + spread} ${130 + offset}C${120 + spread} ${
        -90 + offset
      } ${380 + spread} ${760 - offset} ${760 + spread} ${
        450 - offset
      }C${1040 + spread} ${230 + offset} ${1210 + spread} ${
        300 - offset
      } ${1600 + spread} ${190 + offset}`,
      opacity: 0.18 + index * 0.016,
      width: 0.6 + index * 0.04,
    };
  });

  return (
    <svg
      className="h-full w-full text-white"
      viewBox="0 0 1440 900"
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
      <div className="hero-paths-forward absolute inset-[-12%] opacity-75">
        <FloatingPaths position={1} />
      </div>
      <div className="hero-paths-reverse absolute inset-[-12%] opacity-55">
        <FloatingPaths position={-1} />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#050505]/70" />
    </div>
  );
}
