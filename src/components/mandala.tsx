type MandalaProps = {
  className?: string;
  variant?: "line" | "fill";
};

function petals(count: number, d: string, offset = 0) {
  return Array.from({ length: count }, (_, index) => (
    <path
      key={`${offset}-${index}`}
      d={d}
      transform={`rotate(${offset + (360 / count) * index} 100 100)`}
    />
  ));
}

function dots(count: number, radius: number, size: number) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
    return (
      <circle
        key={index}
        cx={100 + Math.cos(angle) * radius}
        cy={100 + Math.sin(angle) * radius}
        r={size}
      />
    );
  });
}

export function Mandala({ className, variant = "line" }: MandalaProps) {
  if (variant === "fill") {
    return (
      <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
        <g fill="currentColor" stroke="none">
          <g opacity="0.32">{petals(16, "M100 8c6 16 8 32 0 46c-8-14-6-30 0-46z")}</g>
          <g opacity="0.62">{petals(12, "M100 30c5 12 6 22 0 32c-6-10-5-20 0-32z", 10)}</g>
          <g>{petals(8, "M100 50c3.4 8 3.6 14 0 20c-3.6-6-3.4-12 0-20z", 18)}</g>
          {dots(20, 78, 1.7)}
          <circle cx="100" cy="100" r="15" />
          <circle cx="100" cy="100" r="6" fill="var(--mandala-core, #fbf8f5)" />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="2.4" opacity="0.7">
          <circle cx="100" cy="100" r="96" />
          <circle cx="100" cy="100" r="64" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 200" className={`mandala ${className ?? ""}`} aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="97" />
        <circle cx="100" cy="100" r="86" />
        <circle cx="100" cy="100" r="70" />
        <circle cx="100" cy="100" r="46" />
        <circle cx="100" cy="100" r="22" />
        {petals(16, "M100 5c5.2 16 7.2 30 0 44c-7.2-14-5.2-28 0-44z")}
        {petals(12, "M100 30c4.2 12 5.2 21 0 30c-5.2-9-4.2-18 0-30z", 15)}
        {petals(8, "M100 52c3 8 3.2 13 0 18c-3.2-5-3-10 0-18z", 22)}
      </g>
      <g fill="currentColor" stroke="none">
        {dots(24, 78, 1.35)}
        <circle cx="100" cy="100" r="3.4" />
      </g>
    </svg>
  );
}
