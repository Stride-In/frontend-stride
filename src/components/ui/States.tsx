import { AlertCircle, Loader2 } from "lucide-react";

export function LoadingState() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#e8edf2] bg-white p-4 text-sm text-[#5a6a80]">
      <Loader2 className="animate-spin text-stride-teal" size={18} />
      Loading state siap untuk request API.
    </div>
  );
}

export function EmptyState({ title, description, compact = false }: { title: string; description: string; compact?: boolean }) {
  return (
    <div className={`rounded-2xl border border-dashed border-[#e8edf2] bg-white ${compact ? "p-4" : "mt-6 p-6"} text-sm text-[#5a6a80]`}>
      <p className="font-black text-stride-ink">{title}</p>
      <p className="mt-1">{description}</p>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <AlertCircle size={18} className="mt-0.5 shrink-0" />
      {message}
    </div>
  );
}
