import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-stride-teal">{eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-stride-ink sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#5a6a80]">{description}</p>
      </div>
      {action}
    </div>
  );
}
