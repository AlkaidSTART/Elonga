interface ChenxiEmblemProps {
  size?: number;
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Custom architectural dawn emblem for 昆明市官渡区晨希公益服务中心.
 * Combines a rising morning sun (晨希) cradled by a warm horizon bowl/arch.
 */
export function ChenxiEmblem({ size = 32, variant = "dark", className = "" }: ChenxiEmblemProps) {
  const frameStroke = variant === "dark" ? "#121E28" : "#F5F3EE";
  const bowlStroke = variant === "dark" ? "#121E28" : "#F5F3EE";
  const sunFill = variant === "dark" ? "#C87D2F" : "#E5A952";
  const rayStroke = variant === "dark" ? "#C87D2F" : "#E5A952";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 select-none ${className}`}
    >
      <rect
        x="1.25"
        y="1.25"
        width="33.5"
        height="33.5"
        rx="8"
        stroke={frameStroke}
        strokeOpacity={variant === "dark" ? "0.18" : "0.24"}
        strokeWidth="1.25"
      />
      {/* Subtle morning rays */}
      <path
        d="M18 6.75V9.25M11.6 9.6L13.2 11.2M24.4 9.6L22.8 11.2"
        stroke={rayStroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Rising morning sun */}
      <path
        d="M12.25 19.75C12.25 16.5744 14.8244 14 18 14C21.1756 14 23.75 16.5744 23.75 19.75H12.25Z"
        fill={sunFill}
      />
      {/* Horizon line */}
      <path d="M8.5 21.75H27.5" stroke={bowlStroke} strokeWidth="1.5" strokeLinecap="round" />
      {/* Cradling bowl / community warmth arc */}
      <path
        d="M10.5 24.5C12.2 27.2 14.95 28.75 18 28.75C21.05 28.75 23.8 27.2 25.5 24.5"
        stroke={bowlStroke}
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}
