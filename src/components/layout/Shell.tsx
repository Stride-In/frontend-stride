import type { ReactNode } from "react";
import type { Navigate } from "../../types/domain";
import { Navbar } from "./Navbar";

export function Shell({ children, navigate, active = "Home" }: { children: ReactNode; navigate: Navigate; active?: string }) {
  return (
    <main className="min-h-screen bg-white font-sans text-stride-text">
      <Navbar navigate={navigate} active={active} />
      {children}
    </main>
  );
}
