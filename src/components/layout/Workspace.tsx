import type { ReactNode } from "react";
import type { Navigate, Page } from "../../types/domain";
import { Navbar } from "./Navbar";

export function Workspace({ children, navigate, active }: { children: ReactNode; navigate: Navigate; active: string }) {
  const links: Array<[string, Page]> = [
    ["Profile", "mentorProfile"],
    ["Services", "mentorServices"],
    ["Requests", "mentorRequests"],
    ["Reports", "mentorReport"],
    ["Admin", "adminMentors"],
  ];

  return (
    <main className="min-h-screen bg-white font-sans text-stride-text">
      <Navbar navigate={navigate} active={active === "Reports" ? "Reports" : "Mentors"} />
      <div className="lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-[#e8edf2] bg-white p-4 lg:min-h-[calc(100vh-60px)] lg:border-b-0 lg:border-r lg:p-6">
        <button className="font-display text-[22px] font-black tracking-[-0.03em] text-stride-ink" onClick={() => navigate("home")}>Stride<span className="text-stride-teal">.</span></button>
        <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#8a9ab0]">Mentor Workspace</p>
        <nav className="mt-6 flex gap-2 overflow-x-auto lg:grid">
          {links.map(([label, target]) => (
            <button
              key={label}
              onClick={() => navigate(target)}
              className={`whitespace-nowrap rounded-[10px] px-4 py-3 text-left text-sm font-bold ${active === label ? "bg-stride-ink text-white" : "text-[#5a6a80] hover:bg-stride-soft"}`}
            >
              {label}
            </button>
          ))}
        </nav>
      </aside>
      <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 lg:px-10">{children}</section>
      </div>
    </main>
  );
}
