import { type FormEvent, useState } from "react";
import { Bell, Menu, Search, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { setHomeSearchQuery } from "../../features/ui/uiSlice";
import type { Navigate, Page } from "../../types/domain";

const navItems: Array<{ label: string; target: Page; aliases?: string[]; requiresAuth?: boolean }> = [
  { label: "Find a Mentor", target: "search", aliases: ["Search", "Mentors"] },
  { label: "Become a Mentor", target: "becomeMentor", aliases: ["Mentor"] },
  { label: "Dashboard", target: "dashboard", aliases: ["Dashboard"], requiresAuth: true },
];

export function Navbar({ navigate, active = "Find a Mentor" }: { navigate: Navigate; active?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const searchQuery = useAppSelector((state) => state.ui.homeSearchQuery);
  const visibleNavItems = navItems.filter((item) => !item.requiresAuth || user);
  const isActive = (item: (typeof navItems)[number]) => item.label === active || item.aliases?.includes(active);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    navigate("search");
  };

  const goTo = (target: Page) => {
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#d3dae5] bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col px-5 py-3 sm:px-8 md:h-[75px] md:flex-row md:items-center md:justify-between md:gap-4 md:py-0 lg:px-10">
        <div className="flex items-center justify-between gap-5 md:justify-start md:gap-8">
          <button className="font-display text-[24px] font-black tracking-[-0.02em] text-[#082c52]" onClick={() => navigate("home")}>
            Stride
          </button>

          <nav className="hidden items-center gap-7 md:flex">
            {visibleNavItems.map((item) => (
              <button
                key={item.label}
                className={`text-[14px] font-extrabold transition hover:text-[#082c52] ${isActive(item) ? "text-[#082c52]" : "text-[#4f5965]"}`}
                onClick={() => goTo(item.target)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#d3dae5] text-[#082c52] md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-4 grid gap-4 rounded-[14px] border border-[#d3dae5] bg-white p-4 shadow-[0_16px_34px_rgba(8,44,82,0.12)] md:hidden">
            <nav className="grid gap-2">
              {visibleNavItems.map((item) => (
                <button
                  key={item.label}
                  className={`rounded-[10px] px-3 py-2 text-left text-[14px] font-extrabold ${isActive(item) ? "bg-[#eef3f7] text-[#082c52]" : "text-[#4f5965]"}`}
                  onClick={() => goTo(item.target)}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <form onSubmit={submitSearch} className="flex h-10 w-full min-w-0 items-center gap-3 rounded-full bg-[#eef0f2] px-4 text-left text-[15px] font-medium text-[#7b8490]">
              <Search size={20} />
              <input
                value={searchQuery}
                onChange={(event) => dispatch(setHomeSearchQuery(event.target.value))}
                placeholder="Search mentors..."
                className="min-w-0 flex-1 bg-transparent text-[#082c52] outline-none placeholder:text-[#7b8490]"
              />
            </form>

            {user ? (
              <div className="flex items-center justify-between gap-3">
                <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full text-[#082c52]">
                  <Bell size={20} />
                  <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#c91d1d]" />
                </button>
                <button
                  className="inline-flex h-10 flex-1 items-center justify-between gap-3 rounded-full border border-[#c9d1dd] bg-[#f5f6f7] py-1 pl-4 pr-1 text-[14px] font-extrabold text-[#29313a]"
                  onClick={() => goTo("accountSettings")}
                >
                  <span>My Account</span>
                  <img src="/mentor-portrait.png" alt="" className="h-8 w-8 rounded-full object-cover" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => goTo("login")} className="min-h-10 rounded-full border border-[#c9d1dd] text-[14px] font-extrabold text-[#183e66]">
                  Login
                </button>
                <button onClick={() => goTo("signup")} className="min-h-10 rounded-full bg-[#082c52] px-5 text-[14px] font-extrabold text-white">
                  Get Started
                </button>
              </div>
            )}
          </div>
        )}

        <div className="hidden min-w-0 flex-col gap-3 md:flex md:flex-row md:items-center md:gap-4">
          <form onSubmit={submitSearch} className="flex h-10 w-full min-w-0 items-center gap-3 rounded-full bg-[#eef0f2] px-4 text-left text-[15px] font-medium text-[#7b8490] md:h-[38px] md:w-[250px] md:text-[16px]">
            <Search size={20} />
            <input
              value={searchQuery}
              onChange={(event) => dispatch(setHomeSearchQuery(event.target.value))}
              placeholder="Search mentors..."
              className="min-w-0 flex-1 bg-transparent text-[#082c52] outline-none placeholder:text-[#7b8490]"
            />
          </form>

          {user ? (
            <div className="hidden items-center gap-4 md:flex">
              <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full text-[#082c52] transition hover:bg-[#eef0f2]">
                <Bell size={20} />
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#c91d1d]" />
              </button>
              <button
                className="inline-flex h-10 items-center gap-3 rounded-full border border-[#c9d1dd] bg-[#f5f6f7] py-1 pl-4 pr-1 text-[14px] font-extrabold text-[#29313a] shadow-sm"
                onClick={() => navigate("accountSettings")}
              >
                <span>My Account</span>
                <img src="/mentor-portrait.png" alt="" className="h-8 w-8 rounded-full object-cover" />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-4 md:flex">
              <button onClick={() => navigate("login")} className="text-[14px] font-extrabold text-[#183e66]">
                Login
              </button>
              <button onClick={() => navigate("signup")} className="min-h-10 rounded-full bg-[#082c52] px-5 text-[14px] font-extrabold text-white transition hover:bg-[#0c3969] sm:px-7">
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
