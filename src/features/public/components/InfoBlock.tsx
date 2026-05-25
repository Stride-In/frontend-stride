import React from "react";

export function InfoBlock({ icon, label, value, helper }: { icon: React.ReactNode; label: string; value: string; helper: string }) {
  return (
    <div className="rounded-stride border border-stride-line bg-white p-4">
      {React.cloneElement(icon as React.ReactElement<{ className?: string; size?: number }>, { className: "text-stride-teal", size: 20 })}
      <p className="mt-3 text-xs font-black uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-1 font-black text-stride-ink">{value}</p>
      <p className="text-sm text-slate-500">{helper}</p>
    </div>
  );
}
