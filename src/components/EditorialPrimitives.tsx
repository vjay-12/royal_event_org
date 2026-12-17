"use client";

import { ArrowUpRight } from "lucide-react";

interface TimestampEyebrowProps {
  time: string;
  label: string;
  tone?: "dark" | "light";
}

export function TimestampEyebrow({
  time,
  label,
  tone = "light",
}: TimestampEyebrowProps) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-[#8F2D1E]"
      />
      <span
        className={`tabular-nums ${
          tone === "dark" ? "text-[#CFA65B]" : "text-[#9A7234]"
        }`}
      >
        {time}
      </span>
      <span
        className={tone === "dark" ? "text-[#EDE3D2]/75" : "text-[#665B52]"}
      >
        {label}
      </span>
    </div>
  );
}

interface SplitArrowButtonProps {
  href?: string;
  onClick?: () => void;
  label: string;
  variant?: "sindoor" | "silk" | "teak";
  external?: boolean;
  className?: string;
}

export function SplitArrowButton({
  href,
  onClick,
  label,
  variant = "sindoor",
  external = false,
  className = "",
}: SplitArrowButtonProps) {
  const outerClasses =
    variant === "sindoor"
      ? "bg-[#8F2D1E] text-[#F7F1E5] hover:bg-[#762417]"
      : variant === "silk"
      ? "bg-[#EDE3D2] text-[#211B18] border border-[#9A7234]/25 hover:border-[#8F2D1E]"
      : "bg-[#1D1714] text-[#F7F1E5] border border-[#CFA65B]/30 hover:border-[#CFA65B]";

  const badgeClasses =
    variant === "sindoor"
      ? "bg-[#1D1714]/30 text-[#F7F1E5]"
      : variant === "silk"
      ? "bg-[#1D1714] text-[#F7F1E5]"
      : "bg-[#8F2D1E] text-[#F7F1E5]";

  const content = (
    <>
      <span className="px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase sm:px-5">
        {label}
      </span>
      <span
        className={`mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${badgeClasses}`}
      >
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </>
  );

  const sharedClass = `group inline-flex cursor-pointer items-center gap-1 rounded-[4px] py-1 transition-colors ${outerClasses} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={sharedClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClass}>
      {content}
    </button>
  );
}
