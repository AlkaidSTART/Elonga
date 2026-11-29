import Image from "next/image";

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export function BrandLogo({ size = 24, className = "" }: BrandLogoProps) {
  return (
    <Image
      src="/elonga-logo.webp"
      alt="Elonga"
      width={size}
      height={size}
      unoptimized
      decoding="async"
      className={`shrink-0 object-contain select-none ${className}`}
    />
  );
}
