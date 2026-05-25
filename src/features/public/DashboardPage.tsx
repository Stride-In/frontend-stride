import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Code2,
  CreditCard,
  GraduationCap,
  LayoutGrid,
  Lock,
  Mail,
  Search,
  Users,
  Video,
} from "lucide-react";
import { Navbar } from "../../components/layout";
import type { Navigate } from "../../types/domain";

type DashboardView = "overview" | "mentors" | "schedule" | "learning" | "payments";

const menuItems: Array<{ id: DashboardView; label: string; icon: typeof LayoutGrid }> = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "mentors", label: "Mentors", icon: Users },
  { id: "schedule", label: "Schedule", icon: CalendarDays },
  { id: "learning", label: "Learning Path", icon: GraduationCap },
  { id: "payments", label: "Payments", icon: CreditCard },
];

function Sidebar({ active, onChange, navigate }: { active: DashboardView; onChange: (view: DashboardView) => void; navigate: Navigate }) {
  return (
    <aside className="flex border-b border-[#cfd6e0] bg-[#eef2f6] px-5 py-5 lg:sticky lg:top-[75px] lg:h-[calc(100vh-75px)] lg:w-[280px] lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
      <div className="hidden lg:block">
        <p className="text-[15px] font-extrabold uppercase tracking-[0.08em] text-[#7a8490]">Stride</p>
        <p className="mt-1 text-[24px] font-black tracking-[-0.02em] text-[#082c52]">Mentee Portal</p>
      </div>

      <div className="flex w-full items-center gap-3 overflow-x-auto lg:mt-14 lg:grid lg:gap-2 lg:overflow-visible">
        <button onClick={() => navigate("dashboard")} className="shrink-0 text-[15px] font-black uppercase tracking-[0.08em] text-[#082c52] lg:hidden">
          Dashboard
        </button>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`flex h-11 shrink-0 items-center gap-3 rounded-[8px] px-3 text-[15px] font-extrabold transition lg:h-[39px] lg:w-full lg:px-2 ${
                isActive ? "bg-[#1c416f] text-[#9fb7d9]" : "text-[#4f5965] hover:bg-white"
              }`}
            >
              <Icon size={23} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <button
        onClick={() => navigate("search")}
        className="mt-auto hidden h-[58px] items-center justify-center gap-3 rounded-[8px] bg-[#1c416f] text-[18px] font-extrabold text-[#9fb7d9] lg:flex"
      >
        <Search size={23} />
        Find a Mentor
      </button>
    </aside>
  );
}

function ProgressBar({ value, color = "#1c416f" }: { value: number; color?: string }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-[#e1e5ea]">
      <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
    </div>
  );
}

function OverviewView() {
  return (
    <>
      <header>
        <h1 className="text-[40px] font-black leading-[1.05] tracking-[-0.02em] text-[#082c52] sm:text-[56px]">Welcome back, Sarah</h1>
        <p className="mt-3 text-[22px] font-medium text-[#555d68]">Ready to continue your learning journey?</p>
      </header>

      <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1fr)_370px]">
        <main className="grid gap-7">
          <section className="relative overflow-hidden rounded-[12px] border border-[#c8d0db] bg-white p-8 shadow-sm">
            <div className="absolute -right-3 -top-24 h-56 w-56 rounded-full bg-[#e7eefb]" />
            <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="flex items-center gap-3 text-[31px] font-black text-[#082c52]">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d5e5ff] text-[#1c416f]">
                    <Clock3 size={19} />
                  </span>
                  Upcoming Session
                </h2>
                <div className="mt-7 flex items-center gap-5">
                  <img src="/mentor-portrait.png" alt="" className="h-[84px] w-[84px] rounded-full object-cover" />
                  <div>
                    <p className="text-[19px] font-black text-[#1f242b]">Alex Chen</p>
                    <p className="text-[22px] font-medium text-[#404852]">Next.js Authentication Deep Dive</p>
                    <p className="text-[17px] font-black text-[#082c52]">Today, 2:00 PM - 3:00 PM EST</p>
                  </div>
                </div>
              </div>
              <button className="relative min-h-[64px] rounded-[8px] bg-[#1c416f] px-10 text-[18px] font-black text-[#9fb7d9]">Join Meeting</button>
            </div>
          </section>

          <section className="rounded-[12px] border border-[#c8d0db] bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between gap-5">
              <h2 className="text-[31px] font-black text-[#082c52]">Recent Reports</h2>
              <button className="flex items-center gap-2 text-[16px] font-black text-[#082c52]">
                View All <ArrowRight size={18} />
              </button>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left">
                <thead className="border-b border-[#c8d0db] text-[15px] font-black text-[#555d68]">
                  <tr>
                    <th className="py-3">Date</th>
                    <th>Mentor</th>
                    <th>Topic</th>
                    <th>Status</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="text-[20px] text-[#22282f]">
                  <tr className="border-b border-[#c8d0db]">
                    <td className="py-5">Oct 12</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <img src="/auth-hero-collaboration.png" alt="" className="h-9 w-9 rounded-full object-cover" />
                        Maria G.
                      </div>
                    </td>
                    <td>React Performance</td>
                    <td>
                      <span className="inline-flex items-center gap-2 rounded-[7px] bg-[#cfe0fb] px-3 py-2 text-[14px] font-bold text-[#26364a]">
                        <CheckCircle2 size={16} /> Report Received - Escrow Released
                      </span>
                    </td>
                    <td className="text-right text-[16px] font-black text-[#082c52]">View Report</td>
                  </tr>
                  <tr className="border-b border-[#c8d0db]">
                    <td className="py-5">Oct 05</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <img src="/mentor-portrait.png" alt="" className="h-9 w-9 rounded-full object-cover" />
                        Alex C.
                      </div>
                    </td>
                    <td>API Design Basics</td>
                    <td>
                      <span className="inline-flex items-center gap-2 rounded-[7px] bg-[#eceeef] px-3 py-2 text-[14px] font-bold text-[#686f79]">
                        <Clock3 size={16} /> Awaiting Mentor Report
                      </span>
                    </td>
                    <td className="text-right text-[16px] font-black text-[#999]">
                      <span className="inline-flex items-center gap-2">
                        <Lock size={17} /> Pending
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>

        <aside className="rounded-[12px] border border-[#c8d0db] bg-white p-8 shadow-sm">
          <h2 className="text-[31px] font-black text-[#082c52]">Learning Progress</h2>
          <div className="mt-7 grid gap-6">
            {[
              ["React Fundamentals", 80, "#1c416f"],
              ["Backend Auth", 45, "#12bee0"],
              ["System Design", 20, "#9fbdf2"],
            ].map(([label, value, color]) => (
              <div key={label as string}>
                <div className="mb-2 flex justify-between text-[18px] font-black text-[#242a32]">
                  <span>{label}</span>
                  <span className="text-[#555d68]">{value}%</span>
                </div>
                <ProgressBar value={value as number} color={color as string} />
              </div>
            ))}
          </div>
          <div className="mt-44 border-t border-[#c8d0db] pt-6">
            <p className="text-[17px] font-black text-[#555d68]">Recently Discussed Topics</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["JWT Tokens", "Hooks", "Memoization"].map((tag) => (
                <span key={tag} className="rounded-[7px] border border-[#c8d0db] bg-[#f2f4f6] px-3 py-1 text-[16px] font-black text-[#29313a]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

function ScheduleView() {
  const days = [
    ["Sun", "1", ""],
    ["Mon", "2", ""],
    ["Tue", "3", ""],
    ["Wed", "4", ""],
    ["Thu", "5", ""],
    ["Fri", "6", "cyan"],
    ["Sat", "7", ""],
    ["", "8", ""],
    ["", "9", "active"],
    ["", "10", ""],
    ["", "11", ""],
    ["", "12", ""],
    ["", "13", "gray"],
    ["", "14", ""],
  ];

  return (
    <>
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <header>
          <h1 className="text-[44px] font-black leading-[1.02] tracking-[-0.02em] text-[#082c52] sm:text-[58px]">My Schedule</h1>
          <p className="mt-3 text-[23px] font-medium text-[#555d68]">Manage your upcoming mentorship sessions.</p>
        </header>
        <div className="inline-flex w-fit rounded-[8px] bg-[#e9ecef] p-1 text-[18px] font-black text-[#4a515b]">
          <button className="rounded-[7px] bg-white px-7 py-3 text-[#082c52] shadow-sm">Upcoming</button>
          <button className="px-7 py-3">Past Sessions</button>
        </div>
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1fr)_370px]">
        <main className="grid gap-8">
          <section className="rounded-[12px] border border-[#c8d0db] bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-[33px] font-black text-[#082c52]">October 2023</h2>
              <div className="flex gap-2">
                <button className="grid h-10 w-10 place-items-center rounded-[6px] border border-[#c8d0db]"><ChevronLeft size={22} /></button>
                <button className="grid h-10 w-10 place-items-center rounded-[6px] border border-[#c8d0db]"><ChevronRight size={22} /></button>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-7 gap-4 text-center">
              {days.map(([weekday, date, dot], index) => (
                <div key={`${date}-${index}`} className={`rounded-[8px] py-3 text-[22px] font-medium ${dot === "active" ? "bg-[#082c52] text-white" : "text-[#22282f]"}`}>
                  <p className="mb-8 text-[15px] font-black uppercase tracking-[0.08em] text-[#555d68]">{weekday}</p>
                  <span className={index < 2 ? "text-[#c3c8d0]" : ""}>{date}</span>
                  <span className={`mx-auto mt-3 block h-2 w-2 rounded-full ${dot === "cyan" || dot === "active" ? "bg-[#12bee0]" : dot === "gray" ? "bg-[#6d737c]" : "bg-transparent"}`} />
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-5 rounded-[12px] border border-[#c8d0db] bg-white p-8 shadow-sm md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-[#eceeef] text-[#555d68]">
                <ArrowRight size={24} />
              </span>
              <div>
                <p className="text-[19px] font-black text-[#082c52]">Calendar Sync</p>
                <p className="max-w-[360px] text-[17px] font-extrabold text-[#4f5965]">Never miss a session. Connect your external calendar.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="inline-flex h-12 items-center gap-3 rounded-[8px] border border-[#c8d0db] px-7 text-[18px] font-extrabold"><CalendarDays size={20} /> Google</button>
              <button className="inline-flex h-12 items-center gap-3 rounded-[8px] border border-[#c8d0db] px-7 text-[18px] font-extrabold"><Mail size={20} /> Outlook</button>
            </div>
          </section>
        </main>

        <aside>
          <h2 className="mb-7 text-[33px] font-black text-[#082c52]">Up Next</h2>
          <div className="grid gap-5">
            <SessionCard accent title="Portfolio Review" time="2:00 PM - 3:00 PM" mentor="David Chen" role="Senior UX Director" cta="Join Meeting" />
            <SessionCard title="Career Path Planning" time="10:00 AM - 10:45 AM" mentor="Sarah Jenkins" role="Product Management" cta="Reschedule" />
          </div>
        </aside>
      </div>
    </>
  );
}

function SessionCard({ accent, title, time, mentor, role, cta }: { accent?: boolean; title: string; time: string; mentor: string; role: string; cta: string }) {
  return (
    <article className={`rounded-[12px] border border-[#c8d0db] bg-white p-7 shadow-sm ${accent ? "border-l-[5px] border-l-[#12bee0]" : ""}`}>
      {accent && <span className="rounded-[5px] bg-[#e9f1fb] px-3 py-1 text-[15px] font-black text-[#082c52]">Today</span>}
      <h3 className="mt-4 text-[25px] font-black text-[#242a32]">{title}</h3>
      <p className="mt-2 flex items-center gap-2 text-[19px] font-bold text-[#444c56]">
        <Clock3 size={18} /> {time}
      </p>
      <div className="my-6 border-t border-[#d8dee6]" />
      <div className="flex items-center gap-4">
        <img src={accent ? "/auth-hero-collaboration.png" : "/mentor-portrait.png"} alt="" className="h-14 w-14 rounded-full object-cover" />
        <div>
          <p className="text-[20px] font-black text-[#20252c]">{mentor} <BadgeCheck className="inline text-[#12bee0]" size={17} /></p>
          <p className="text-[17px] font-bold text-[#4f5965]">{role}</p>
        </div>
      </div>
      <button className={`mt-7 h-14 w-full rounded-[8px] text-[18px] font-black ${accent ? "bg-[#082c52] text-white" : "border border-[#c8d0db] text-[#082c52]"}`}>
        {accent && <Video className="mr-2 inline" size={20} />}
        {cta}
      </button>
    </article>
  );
}

function LearningPathView() {
  return (
    <>
      <header>
        <h1 className="text-[44px] font-black leading-[1.02] tracking-[-0.02em] text-[#082c52] sm:text-[58px]">Your Journey</h1>
        <p className="mt-3 text-[23px] font-medium text-[#555d68]">Track your progress and discover recommended next steps to master your skills.</p>
      </header>

      <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1fr)_370px]">
        <main className="grid gap-8">
          <section className="rounded-[12px] border border-[#c8d0db] bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="flex items-center gap-4 text-[32px] font-black text-[#082c52]">
                  <Code2 className="text-[#057f91]" size={30} /> Advanced React Patterns
                </h2>
                <p className="mt-3 text-[22px] font-medium text-[#555d68]">Focusing on performance optimization and state management.</p>
              </div>
              <span className="w-fit rounded-full bg-[#1c416f] px-5 py-2 text-[15px] font-black text-[#9fb7d9]">In Progress</span>
            </div>
            <div className="mt-9">
              <div className="mb-3 flex justify-between text-[19px] font-black text-[#20252c]">
                <span>Track Completion</span>
                <span className="text-[#057f91]">65%</span>
              </div>
              <ProgressBar value={65} color="#057f91" />
            </div>
            <div className="mt-8 grid gap-8 pl-6">
              <Milestone done title="Hooks Deep Dive" desc="Completed 3 sessions with Sarah J." />
              <Milestone active title="Context vs Redux" desc="Evaluating state management solutions for scale." />
              <Milestone title="Performance Optimization" desc="Memoization and code splitting strategies." />
            </div>
          </section>

          <section className="rounded-[12px] border border-[#c8d0db] bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="flex items-center gap-4 text-[31px] font-black text-[#242a32]">
                  <span className="text-[#7c828b]">A</span> System Design Basics
                </h2>
                <p className="mt-6 flex flex-wrap gap-6 text-[16px] font-black text-[#555d68]">
                  <span className="inline-flex items-center gap-1"><GraduationCap size={18} /> 5 Sessions</span>
                  <span>-</span>
                  <span className="inline-flex items-center gap-1"><BadgeCheck size={18} /> Certificate Earned</span>
                </p>
              </div>
              <span className="w-fit rounded-full bg-[#e4e6e8] px-5 py-2 text-[15px] font-black text-[#424850]">Completed</span>
            </div>
          </section>
        </main>

        <aside className="grid content-start gap-8">
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-[12px] bg-[#082c52] p-7 text-center text-white">
              <p className="text-[58px] font-black leading-none">12</p>
              <p className="mt-2 text-[16px] font-black text-[#b5c8e6]">Total Sessions</p>
            </div>
            <div className="rounded-[12px] bg-[#12bee0] p-7 text-center text-[#04546a]">
              <p className="text-[58px] font-black leading-none">3</p>
              <p className="mt-2 text-[16px] font-black">Skills Mastered</p>
            </div>
          </div>
          <section className="rounded-[12px] border border-[#c8d0db] bg-white p-8 shadow-sm">
            <h2 className="text-[34px] font-black text-[#082c52]">Next Steps</h2>
            <p className="mt-2 text-[17px] font-black leading-tight text-[#4f5965]">Mentors to help you reach your next milestone.</p>
            <div className="mt-8 grid gap-8">
              {[
                ["David Chen", "Sr. Frontend Eng @..."],
                ["Elena Rodriguez", "React Performance..."],
              ].map(([name, role], index) => (
                <div key={name} className="flex items-center gap-4">
                  <img src={index === 0 ? "/mentor-portrait.png" : "/auth-hero-collaboration.png"} alt="" className="h-14 w-14 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[19px] font-black text-[#20252c]">{name}</p>
                    <p className="truncate text-[15px] font-black text-[#4f5965]">{role}</p>
                  </div>
                  <ChevronRight className="text-[#7a828d]" />
                </div>
              ))}
            </div>
            <button className="mt-12 h-13 w-full rounded-[8px] bg-[#082c52] px-6 py-4 text-[18px] font-black text-white">Explore All Mentors</button>
          </section>
        </aside>
      </div>
    </>
  );
}

function Milestone({ title, desc, done, active }: { title: string; desc: string; done?: boolean; active?: boolean }) {
  return (
    <div className="relative border-l-2 border-[#e2e6ea] pl-8">
      <span className={`absolute -left-[8px] top-2 h-4 w-4 rounded-full border-2 border-white ${done ? "bg-[#057f91]" : active ? "bg-[#082c52] ring-4 ring-[#e5edf7]" : "bg-[#e2e6ea]"}`} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className={`text-[20px] font-black ${done || active ? "text-[#082c52]" : "text-[#888f99]"}`}>{title}</h3>
          <p className={`mt-1 text-[16px] font-black ${done || active ? "text-[#4f5965]" : "text-[#9aa1aa]"}`}>{desc}</p>
          {active && (
            <button className="mt-5 inline-flex h-11 items-center gap-3 rounded-[8px] border border-[#057f91] px-5 text-[16px] font-black text-[#057f91]">
              <CalendarDays size={18} /> Book Next Session
            </button>
          )}
        </div>
        {done && <CheckCircle2 className="mt-1 text-[#057f91]" size={27} />}
      </div>
    </div>
  );
}

export function DashboardPage({ navigate }: { navigate: Navigate }) {
  const [active, setActive] = useState<DashboardView>("overview");

  return (
    <div className="min-h-screen bg-[#f3f6f9] font-display text-[#20252c]">
      <Navbar navigate={navigate} active="Dashboard" />
      <div className="lg:flex">
        <Sidebar active={active} onChange={setActive} navigate={navigate} />
        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-12 xl:px-14">
          <div className="mx-auto max-w-[1230px]">
            {active === "overview" && <OverviewView />}
            {active === "schedule" && <ScheduleView />}
            {active === "learning" && <LearningPathView />}
            {(active === "mentors" || active === "payments") && <OverviewView />}
          </div>
        </main>
      </div>
    </div>
  );
}
