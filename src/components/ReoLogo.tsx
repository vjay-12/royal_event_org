import React from "react";

interface ReoLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export default function ReoLogo({
  variant = "light",
  className = "h-8 w-auto",
}: ReoLogoProps) {
  const toneClass = variant === "dark" ? "text-brass-dark" : "text-brass-light";

  return (
    <svg
      viewBox="0 0 124 58"
      width={124}
      height={58}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="REO — Royal Event Organizer"
      className={`${toneClass} ${className}`}
    >
      {/* Minimalist Three-Point Crown Centered Above the "E" */}
      <circle cx="61" cy="4.2" r="1.65" fill="currentColor" />
      <path
        d="M50.5 14.2C50.1 11.4 49.4 9.2 48.8 7.8C51.3 9.7 53.7 11.1 55.6 11.6C57.6 10.6 59.5 8.5 61 6.3C62.5 8.5 64.4 10.6 66.4 11.6C68.3 11.1 70.7 9.7 73.2 7.8C72.6 9.2 71.9 11.4 71.5 14.2C68.1 13.7 64.6 13.5 61 13.5C57.4 13.5 53.9 13.7 50.5 14.2Z"
        fill="currentColor"
      />
      <path
        d="M50.5 14.8C54 14.2 57.5 13.9 61 13.9C64.5 13.9 68 14.2 71.5 14.8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Bodoni-Style Editorial REO Lettermark */}
      <text
        x="62"
        y="50"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-serif), 'Bodoni Moda', Georgia, serif",
          fontSize: "41px",
          fontWeight: 500,
          letterSpacing: "0.06em",
        }}
      >
        REO
      </text>
    </svg>
  );
}
