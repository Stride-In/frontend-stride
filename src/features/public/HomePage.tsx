import { ArrowDown, ArrowRight, BadgeCheck, CalendarCheck2, Search, Sparkles, Video } from "lucide-react";
import type { Navigate, Service } from "../../types/domain";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { Navbar } from "../../components/layout";
import { setHomeSearchQuery } from "../ui/uiSlice";

const popularSkills = ["React Specialist", "Backend Architect", "UX Research"];

const processSteps = [
  {
    icon: Search,
    title: "Search",
    desc: "Find experts by niche skill, role, or company.",
    tone: "bg-[#d9e5ff] text-[#082c52]",
  },
  {
    icon: CalendarCheck2,
    title: "Book",
    desc: "Select an available time slot and pay securely.",
    tone: "bg-[#afefff] text-[#0d6680]",
  },
  {
    icon: Video,
    title: "Learn",
    desc: "Join the 1-on-1 session and get actionable advice.",
    tone: "bg-[#d9e5ff] text-[#082c52]",
  },
  {
    icon: Sparkles,
    title: "Grow",
    desc: "Apply insights, leave a review, and advance your career.",
    tone: "bg-[#afefff] text-[#0d6680]",
  },
];

const featuredExperts = [
  {
    name: "Sarah J.",
    title: "Sr. Frontend Engineer at TechFlow",
    tags: ["React Specialist", "Next.js Auth", "Performance"],
    price: "$120",
    duration: "45 min",
    avatar: "bg-[linear-gradient(145deg,#f9d5bb,#496274)]",
  },
  {
    name: "David C.",
    title: "Backend Architect at DataSync",
    tags: ["Express.js", "System Design", "PostgreSQL"],
    price: "$150",
    duration: "60 min",
    avatar: "bg-[linear-gradient(145deg,#d9dfe5,#1f2937)]",
  },
  {
    name: "Elena R.",
    title: "Lead UI/UX Designer at CreateCo",
    tags: ["UI Design", "Design Systems", "Figma"],
    price: "$100",
    duration: "45 min",
    avatar: "bg-[linear-gradient(145deg,#ffd1b8,#536629)]",
  },
];

export function HomePage({ navigate, openService, services }: { navigate: Navigate; openService: (service: Service) => void; services: Service[] }) {
  const dispatch = useAppDispatch();
  const { activeHomeNav, homeSearchQuery } = useAppSelector((state) => state.ui);

  const openExpert = (index: number) => {
    const service = services[Math.min(index, Math.max(services.length - 1, 0))];
    if (service) {
      openService(service);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8fafc] font-sans text-[#082c52]">
      <Navbar navigate={navigate} active={activeHomeNav} />

      <section className="border-b border-[#d3dae5] bg-[radial-gradient(circle_at_5%_88%,rgba(186,236,250,0.75),transparent_25%),radial-gradient(circle_at_82%_2%,rgba(219,229,255,0.9),transparent_31%),#f8fafc]">
        <div className="mx-auto flex min-h-[760px] max-w-[1180px] flex-col items-center px-5 pb-24 pt-[122px] text-center sm:px-8 lg:px-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c6ced9] bg-white/70 px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#56616e] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#087a93]" />
            Trusted by 500+ professionals
          </div>

          <h1 className="mt-8 w-full max-w-[900px] font-display text-[30px] font-extrabold leading-[1.15] text-[#082c52] sm:text-[48px] lg:text-[50px]">
            Unlock your next career move with <span className="text-[#087a93]">1-on-1 expert guidance.</span>
          </h1>

          <p className="mt-7 w-full max-w-[650px] text-[16px] font-medium leading-8 text-[#58616b] sm:text-[18px]">
            Find mentors for niche skills like Programming, Chess, or Design. Book instantly, pay securely.
          </p>

          <div className="mt-12 flex w-full max-w-[680px] items-center gap-2 rounded-full border border-[#c9d1dd] bg-white px-4 py-2 shadow-[0_14px_26px_rgba(8,44,82,0.14)] sm:gap-3 sm:px-5">
            <Search className="shrink-0 text-[#737f8d]" size={22} />
            <input
              value={homeSearchQuery}
              onChange={(event) => dispatch(setHomeSearchQuery(event.target.value))}
              placeholder="What skill do you want to master today?"
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-[16px] font-medium text-[#082c52] outline-none placeholder:text-[#8792a1]"
            />
            <button onClick={() => navigate("search")} className="min-h-11 rounded-full bg-[#082c52] px-5 text-[14px] font-extrabold text-white shadow-sm transition hover:bg-[#0c3969] sm:px-8">
              Search
            </button>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 text-[14px] font-bold text-[#596472]">
            <span>Popular:</span>
            {popularSkills.map((skill) => (
              <button key={skill} onClick={() => dispatch(setHomeSearchQuery(skill))} className="rounded-full border border-[#c8d0da] bg-white/70 px-3.5 py-1 text-[12px] font-extrabold text-[#596472] transition hover:border-[#082c52]">
                {skill}
              </button>
            ))}
          </div>

          <button onClick={() => navigate("search")} className="mt-[70px] inline-flex items-center gap-1 text-[14px] font-extrabold text-[#183e66]">
            Browse Top Mentors <ArrowDown size={18} />
          </button>
        </div>
      </section>

      <section className="border-b border-[#d3dae5] bg-[#f4f6f8] px-5 py-[92px] sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <h2 className="font-display text-[32px] font-extrabold text-[#082c52] sm:text-[38px]">How Stride Works</h2>
            <p className="mt-4 text-[16px] font-medium text-[#58616b]">A seamless process designed to connect you with the right expertise instantly.</p>
          </div>

          <div className="relative mt-[72px] grid gap-6 md:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-[47px] hidden h-px bg-[#cfd6df] md:block" />
            {processSteps.map(({ icon: Icon, title, desc, tone }) => (
              <article key={title} className="relative z-10 flex min-h-[238px] flex-col items-center rounded-[8px] border border-[#c8d0dc] bg-white px-8 py-8 text-center shadow-[0_2px_7px_rgba(8,44,82,0.13)]">
                <div className={`grid h-[62px] w-[62px] place-items-center rounded-full ${tone}`}>
                  <Icon size={28} strokeWidth={2.5} />
                </div>
                <h3 className="mt-5 font-display text-[26px] font-extrabold text-[#082c52]">{title}</h3>
                <p className="mt-3 text-[16px] font-medium leading-7 text-[#58616b]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] px-5 py-[92px] sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-[34px] font-extrabold text-[#082c52]">Featured Experts</h2>
              <p className="mt-3 text-[16px] font-medium text-[#58616b]">Top-rated professionals ready to help you overcome your current hurdles.</p>
            </div>
            <button onClick={() => navigate("search")} className="inline-flex min-h-9 items-center justify-center rounded-full border border-[#082c52] bg-white px-6 text-[14px] font-extrabold text-[#183e66] transition hover:bg-[#eef4f9]">
              View All Mentors
            </button>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredExperts.map((expert, index) => (
              <article key={expert.name} className="rounded-[8px] border border-[#c8d0dc] bg-white p-6 shadow-[0_2px_7px_rgba(8,44,82,0.12)]">
                <div className="flex items-start gap-4">
                  <div className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full border border-[#d2d8e1] bg-white p-1">
                    <div className={`h-full w-full rounded-full ${expert.avatar}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-2 font-display text-[25px] font-extrabold leading-tight text-[#082c52]">
                      {expert.name}
                      <BadgeCheck className="fill-[#087a93] text-white" size={16} strokeWidth={3} />
                    </h3>
                    <p className="mt-1 text-[16px] font-medium leading-6 text-[#58616b]">{expert.title}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {expert.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#eef0f2] px-3 py-1 text-[12px] font-extrabold text-[#596472]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="my-7 h-px bg-[#cfd6df]" />

                <div className="flex items-end justify-between gap-5">
                  <div className="font-display text-[26px] font-extrabold text-[#082c52]">
                    {expert.price} <span className="font-sans text-[16px] font-semibold text-[#58616b]">/ {expert.duration}</span>
                  </div>
                  <button onClick={() => navigate("mentorProfile")} className="inline-flex items-center gap-1 text-[14px] font-extrabold text-[#183e66]">
                    View Profile <ArrowRight size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#f1f3f5] px-5 py-9 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-display text-[25px] font-black text-[#082c52]">Stride</div>
            <p className="mt-3 text-[16px] font-medium text-[#58616b]">© 2024 Stride Mentoring Marketplace. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-[12px] font-extrabold text-[#4f5965]">
            {["About Us", "Careers", "Privacy Policy", "Terms of Service", "Help Center"].map((link) => (
              <button key={link}>{link}</button>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
