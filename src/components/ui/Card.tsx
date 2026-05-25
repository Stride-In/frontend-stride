import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <article className={`rounded-2xl border border-[#e8edf2] bg-white shadow-none ${className}`}>{children}</article>;
}
