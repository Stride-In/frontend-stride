import type { ReactNode } from "react";
import { SectionHeader } from "../ui";

export function FormPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
      <SectionHeader eyebrow="P0 flow" title={title} description={description} />
      {children}
    </section>
  );
}
