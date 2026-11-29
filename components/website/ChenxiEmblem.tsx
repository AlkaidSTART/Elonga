interface ChenxiEmblemProps {
  size?: number;
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Minimal architectural dawn emblem for 昆明市官渡区晨希公益服务中心.
 */
export function ChenxiEmblem({ size = 28, variant = "dark", className = "" }: ChenxiEmblemProps) {
  const primaryStroke = variant === "dark" ? "#16222F" : "#FAF9F6";
  const accentColor = variant === "dark" ? "#B97A3D" : "#DFAA6B";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 select-none ${className}`}
    >
      <circle
        cx="16"
        cy="16"
        r="14.75"
        stroke={primaryStroke}
        strokeOpacity={variant === "dark" ? "0.2" : "0.28"}
        strokeWidth="1.2"
      />
      <path
        d="M11 17.5C11 14.7386 13.2386 12.5 16 12.5C18.7614 12.5 21 14.7386 21 17.5H11Z"
        fill={accentColor}
      />
      <path d="M7.75 19.25H24.25" stroke={primaryStroke} strokeWidth="1.35" strokeLinecap="round" />
      <path
        d="M9.75 21.75C11.2 24.1 13.45 25.4 16 25.4C18.55 25.4 20.8 24.1 22.25 21.75"
        stroke={primaryStroke}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}
