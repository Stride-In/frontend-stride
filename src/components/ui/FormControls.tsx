import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

export function Input({
  icon,
  ariaLabel,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { icon?: ReactNode; ariaLabel?: string }) {
  return (
    <div className="flex min-h-12 items-center gap-2 rounded-[10px] border-2 border-stride-line bg-white px-3 focus-within:border-stride-ink focus-within:ring-0">
      {icon}
      <input aria-label={ariaLabel} className="w-full bg-transparent py-3 outline-none placeholder:text-slate-400" {...props} />
    </div>
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="min-h-36 w-full rounded-[10px] border-2 border-stride-line bg-white p-4 outline-none focus:border-stride-ink focus:ring-0" {...props} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement> & { ariaLabel?: string }) {
  return (
    <div className="flex min-h-12 items-center rounded-[10px] border-2 border-stride-line bg-white px-3">
      <select aria-label={props.ariaLabel} className="w-full bg-transparent py-3 outline-none" {...props} />
      <ChevronDown size={16} />
    </div>
  );
}

export function Field({ label, helper, children }: { label: string; helper?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">{label}</span>
      <div className="mt-2">{children}</div>
      {helper && <p className="mt-2 text-xs text-slate-500">{helper}</p>}
    </label>
  );
}
