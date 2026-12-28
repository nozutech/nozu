import type { ReactNode } from "react";

export const WRAP = "max-w-[1120px] mx-auto px-6 md:px-8";
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316]";
export const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d0d0d]";

export const BTN = `inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-lg font-semibold text-[15px] bg-[#f97316] text-[#0d0d0d] hover:bg-[#fb8a35] active:bg-[#e8650c] transition-colors ${FOCUS}`;
export const LINK = `inline-flex items-center min-h-12 font-medium text-[15px] text-[#e8e3dc] underline underline-offset-[6px] decoration-white/25 hover:decoration-[#f97316] transition-colors ${FOCUS}`;

export function H2({ children, className = "", tone = "text-white" }: { children: ReactNode; className?: string; tone?: string }) {
  return (
    <h2 className={`text-[2rem] leading-[1.08] md:text-[3rem] font-semibold tracking-[-0.03em] text-balance ${tone} ${className}`}>
      {children}
    </h2>
  );
}
