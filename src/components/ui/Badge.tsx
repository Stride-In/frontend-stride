import type { ReactNode } from "react";
import { bookingStatusLabels } from "../../data/mock-data";
import type { BookingStatus } from "../../types/domain";

type BadgeTone = "neutral" | "success" | "warning" | "info";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: BadgeTone }) {
  const tones: Record<BadgeTone, string> = {
    neutral: "bg-stride-soft text-[#3d5a80]",
    success: "bg-[#E7F7F1] text-[#1D9E75]",
    warning: "bg-amber-100 text-amber-800",
    info: "bg-blue-100 text-blue-800",
  };

  return <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-black uppercase tracking-[0.12em] ${tones[tone]}`}>{children}</span>;
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  const tone =
    status === "accepted" || status === "completed" || status === "report_submitted"
      ? "success"
      : status === "rejected" || status === "disputed"
        ? "warning"
        : "info";

  return <Badge tone={tone}>{bookingStatusLabels[status]}</Badge>;
}
