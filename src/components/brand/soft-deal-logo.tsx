import React from "react";

interface SoftDealLogoProps {
  theme?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  subtitle?: string;
}

export function SoftDealMark({
  className = "h-10 w-10",
  theme = "dark",
}: {
  className?: string;
  theme?: "dark" | "light";
}) {
  const baseFill = theme === "dark" ? "#133B63" : "#0A2540";
  const baseStroke = theme === "dark" ? "#F1F5F9" : "none";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Bottom-left Deep Blue base cube */}
      <path
        d="M10 66H34V90H10V66Z"
        fill={baseFill}
        stroke={baseStroke}
        strokeOpacity={theme === "dark" ? 0.35 : 0}
        strokeWidth={theme === "dark" ? 1.5 : 0}
      />

      {/* Center Deep Blue rising pillar */}
      <path
        d="M38 62L60 43V90H38V62Z"
        fill={baseFill}
        stroke={baseStroke}
        strokeOpacity={theme === "dark" ? 0.35 : 0}
        strokeWidth={theme === "dark" ? 1.5 : 0}
      />

      {/* Teal slanted bridge roof */}
      <path d="M10 61L35 39H60L34 61H10Z" fill="#14B8A6" />

      {/* Teal right vertical isometric wall */}
      <path d="M64 41L88 61V71L64 90V41Z" fill="#14B8A6" />
      <path d="M64 41L88 61V71L64 51V41Z" fill="#0D9488" />

      {/* Top ascending Orange growth arrow */}
      <path d="M32 34L56 10L72 23L63 34H32Z" fill="#F97316" />
      <path d="M56 10H88L72 23L56 10Z" fill="#FB923C" />
      <path d="M72 23L88 10V36L72 23Z" fill="#F97316" />
      <path d="M63 34L72 23L88 36V57L63 34Z" fill="#EA580C" />
    </svg>
  );
}

export default function SoftDealLogo({
  theme = "dark",
  size = "md",
  showText = true,
  subtitle,
}: SoftDealLogoProps) {
  const iconSize =
    size === "sm" ? "h-6 w-6" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const textSize =
    size === "sm"
      ? "text-sm"
      : size === "lg"
        ? "text-2xl sm:text-[1.65rem]"
        : "text-xl";

  return (
    <span className="inline-flex items-center gap-3">
      <SoftDealMark
        theme={theme}
        className={`${iconSize} shrink-0 drop-shadow-[0_2px_10px_rgba(20,184,166,0.25)] transition-transform duration-300 group-hover:scale-105`}
      />
      {showText && (
        <span className="flex flex-col leading-tight">
          <span
            className={`font-poppins font-semibold tracking-tight leading-none ${textSize}`}
          >
            <span className={theme === "dark" ? "text-[#F1F5F9]" : "text-[#0A2540]"}>
              Soft{" "}
            </span>
            <span className="text-[#14B8A6]">Deal</span>
          </span>
          {subtitle && (
            <span
              className={`mt-1 text-[10px] font-medium tracking-wide ${
                theme === "dark" ? "text-[#F1F5F9]/65" : "text-[#0A2540]/60"
              }`}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
