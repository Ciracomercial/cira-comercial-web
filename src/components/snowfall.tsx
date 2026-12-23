import type { CSSProperties } from "react";

// Deterministic server-rendered decoration; navigation keeps this layout mounted.
export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 28 }, (_, index) => (
        <span
          className="snowfall-flake"
          key={index}
          style={{
            "--snow-left": `${(index * 37 + 7) % 100}%`,
            "--snow-size": `${8 + (index % 4) * 3}px`,
            "--snow-duration": `${14 + (index % 7) * 2}s`,
            "--snow-delay": `${-(index * 7.3)}s`,
            "--snow-drift": `${(index % 2 === 0 ? 1 : -1) * (18 + (index % 5) * 9)}px`,
            "--snow-opacity": `${0.32 + (index % 4) * 0.12}`,
          } as CSSProperties}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
