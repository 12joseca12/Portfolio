"use client";

import type React from "react";

type CurvedTextProps = {
  text: string;
  radiusPercent?: number;
  className?: string;
};

export const CurvedText: React.FC<CurvedTextProps> = ({
  text,
  radiusPercent = 42,
  className = "",
}) => {
  const chars = text.split("");
  const n = chars.length;

  return (
    <div className={`central-core__curved ${className}`} aria-hidden="true">
      {chars.map((char, i) => {
        const angleRad =
          n > 1 ? Math.PI * (1 - i / (n - 1)) : Math.PI / 2;
        const angleDeg = (angleRad * 180) / Math.PI;
        const x = 50 + radiusPercent * Math.cos(angleRad);
        const y = 50 - radiusPercent * Math.sin(angleRad);
        const rotation = -angleDeg;

        return (
          <span
            key={`${i}-${char}`}
            className="central-core__curved-char"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </div>
  );
};
