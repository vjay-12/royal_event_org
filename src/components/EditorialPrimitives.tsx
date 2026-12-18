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
    <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.04em]">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-[#D94A1E]"
      />
      <span
        className={`tabular-nums ${
          tone === "dark" ? "text-[#F5EFE8]" : "text-[#14100E]"
        }`}
      >
        {time}
      </span>
      <span
        className={tone === "dark" ? "text-[#B5ACA4]" : "text-[#5C534C]"}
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
  variant?: "accent" | "light" | "dark";
  external?: boolean;
  className?: string;
}

export function SplitArrowButton({
  href,
  onClick,
  label,
  variant = "accent",
  external = false,
  className = "",
}: SplitArrowButtonProps) {
  const outerClasses =
    variant === "accent"
      ? "bg-[#D94A1E] text-white hover:bg-[#c23e16]"
      : variant === "light"
      ? "bg-[#ECE4DA] text-[#14100E] hover:bg-[#e2d7ca]"
      : "bg-[#14100E] text-[#F5EFE8] hover:bg-[#231d19]";

  const badgeClasses =
    variant === "accent"
      ? "bg-[#14100E]/25 text-white"
      : variant === "light"
      ? "bg-[#14100E] text-white"
      : "bg-[#D94A1E] text-white";

  const content = (
    <>
      <span className="px-4 py-2 text-xs font-medium tracking-[0.02em] sm:px-5 sm:text-[13px]">
        {label}
      </span>
      <span
        className={`mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${badgeClasses}`}
      >
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </>
  );

  const sharedClass = `group inline-flex cursor-pointer items-center justify-between gap-1 rounded-[7px] py-1 transition-colors ${outerClasses} ${className}`;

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
