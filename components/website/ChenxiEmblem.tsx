interface ChenxiEmblemProps {
  size?: number;
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Contemporary Oriental curatorial emblem for 昆明市官渡区晨希公益服务中心.
 * Depicts morning sun rising over a warm community bowl framed within a fine botanical ring,
 * harmonized with Elonga's Warm Editorial Studio palette (#1B4D3E pine + #B85D3B terracotta).
 */
export function ChenxiEmblem({ size = 28, variant = "dark", className = "" }: ChenxiEmblemProps) {
  const primaryStroke = variant === "dark" ? "#1B4D3E" : "#FCFBF8";
  const ringOpacity = variant === "dark" ? "0.24" : "0.26";
  const accentColor = variant === "dark" ? "#B85D3B" : "#E08E68";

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
      {/* Outer archival compass ring */}
      <circle
        cx="18"
        cy="18"
        r="16.5"
        stroke={primaryStroke}
        strokeOpacity={ringOpacity}
        strokeWidth="1.1"
      />
      {/* Subtle inner framing ring */}
      <circle
        cx="18"
        cy="18"
        r="13.8"
        stroke={primaryStroke}
        strokeOpacity={variant === "dark" ? "0.1" : "0.14"}
        strokeWidth="0.75"
        strokeDasharray="1.8 2.4"
      />
      {/* Rising dawn sun in terracotta */}
      <path
        d="M12.5 18.8C12.5 15.7624 14.9624 13.3 18 13.3C21.0376 13.3 23.5 15.7624 23.5 18.8H12.5Z"
        fill={accentColor}
      />
      {/* Morning light ray tick */}
      <path
        d="M18 9.2V11.1M11.6 11.9L12.95 13.25M24.4 11.9L23.05 13.25"
        stroke={accentColor}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Horizon / table hairline */}
      <path d="M8.8 20.6H27.2" stroke={primaryStroke} strokeWidth="1.35" strokeLinecap="round" />
      {/* Warm bowl silhouette */}
      <path
        d="M10.8 22.8C12.35 25.85 14.95 27.3 18 27.3C21.05 27.3 23.65 25.85 25.2 22.8"
        stroke={primaryStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Bowl foot accent */}
      <path
        d="M15.4 28.8H20.6"
        stroke={primaryStroke}
        strokeOpacity="0.55"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}
