import { CalendarDays, Check, ChevronDown, MapPin, ShieldCheck, Star, Users, Video, Zap } from "lucide-react";
import { Navbar } from "../../components/layout";
import type { Navigate } from "../../types/domain";

const skills = ["TypeScript", "React / Next.js", "Node.js", "System Design", "Prisma", "Tailwind CSS", "Auth.js", "Career Coaching"];

const profileServices = [
  {
    title: "1-on-1 Technical Unblocking",
    description: "Stuck on a tricky bug or architectural decision? We'll screen share, pair program, and solve the problem together while covering best practices.",
    duration: "60 mins",
    price: "$50",
  },
  {
    title: "Resume & Portfolio Review",
    description: "A thorough teardown of your resume or personal site. I'll provide actionable feedback to help you stand out to recruiters and hiring managers.",
    duration: "Async / Document",
    price: "$30",
  },
];

export function MentorProfile({ navigate }: { navigate: Navigate }) {
  return (
    <main className="min-h-screen bg-[#eef1f5] text-[#1f2732]">
      <Navbar navigate={navigate} active="Find a Mentor" />

      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-10">
        <div className="mb-8 text-[13px] font-bold text-[#4f5965]">
          Mentors &gt; Engineering &gt; <span className="text-[#2a3340]">Alex Chen</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_390px]">
          <div>
            <div className="flex items-start gap-8">
              <div className="relative">
                <img src="/mentor-portrait.png" alt="" className="h-32 w-32 rounded-full border border-[#c6ced8] object-cover ring-4 ring-white" />
                <span className="absolute bottom-2 right-1 grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-[#092f5a] text-white">
                  <Check size={17} />
                </span>
              </div>
              <div>
                <h1 className="font-display text-[44px] font-bold leading-none text-[#1d2430] lg:text-[52px]">Alex Chen</h1>
                <p className="mt-2 text-[24px] font-semibold text-[#4f5965]">Lead Full-Stack Engineer @ TechCorp</p>
                <p className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#4f5965]">
                  <MapPin size={18} /> San Francisco, CA (Remote available)
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 rounded-[12px] border border-[#c6ced8] bg-white px-4 py-4 lg:grid-cols-4">
              {[
                { top: "4.9", bottom: "120 Reviews", icon: <Star size={20} className="fill-current text-[#0c2f59]" /> },
                { top: "300+", bottom: "Sessions completed", icon: <Users size={20} className="text-[#0c2f59]" /> },
                { top: "< 2h", bottom: "Response time", icon: <Zap size={20} className="text-[#0c2f59]" /> },
                { top: "Top 5%", bottom: "Platform Mentor", icon: <ShieldCheck size={20} className="text-[#0c2f59]" /> },
              ].map((item, idx) => (
                <div key={item.top} className={`px-3 ${idx % 4 !== 3 ? "lg:border-r lg:border-[#d5dbe3]" : ""} ${idx < 2 ? "mb-4 lg:mb-0" : ""}`}>
                  <div className="flex items-center gap-2 text-[18px] font-bold text-[#0d2f57]">
                    {item.icon}
                    <span className="font-display text-[30px] leading-none">{item.top}</span>
                  </div>
                  <p className="mt-1 text-[13px] font-semibold text-[#4f5965]">{item.bottom}</p>
                </div>
              ))}
            </div>

            <section className="mt-9">
              <h2 className="font-display text-[28px] font-bold leading-none text-[#1d2430]">About Me</h2>
              <p className="mt-5 text-[20px] leading-9 text-[#4f5965]">
                Hi, I'm Alex! I have over 8 years of experience building scalable web applications and currently lead a cross-functional engineering team. I specialize in the modern JavaScript/TypeScript ecosystem and cloud infrastructure.
              </p>
              <p className="mt-4 text-[20px] leading-9 text-[#4f5965]">
                My passion lies in demystifying complex technical concepts. Whether you're struggling with a specific architectural decision, navigating a tough bug, or looking to level up your career from mid to senior level, I'm here to provide actionable, structured guidance.
              </p>
            </section>

            <section className="mt-8 border-t border-[#ccd3dd] pt-8">
              <h2 className="font-display text-[28px] font-bold leading-none text-[#1d2430]">Expertise & Technologies</h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-[#c6ced8] bg-white px-5 py-2 text-[14px] font-semibold text-[#3f4a56]">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section className="mt-10 border-t border-[#ccd3dd] pt-8">
              <h2 className="font-display text-[28px] font-bold leading-none text-[#1d2430]">Services</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {profileServices.map((item) => (
                  <article key={item.title} className="rounded-[12px] border border-[#c6ced8] bg-white p-6">
                    <h3 className="font-display text-[28px] font-bold leading-tight text-[#1f2732]">{item.title}</h3>
                    <p className="mt-4 text-[17px] leading-7 text-[#4f5965]">{item.description}</p>
                    <div className="mt-6 border-t border-[#ccd3dd] pt-4">
                      <div className="flex items-end justify-between">
                        <p className="text-[16px] text-[#4f5965]">{item.duration}</p>
                        <p className="font-display text-[32px] font-bold leading-none text-[#082c52]">{item.price}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-[12px] border border-[#c6ced8] bg-white p-8 shadow-[0_18px_38px_rgba(8,44,82,0.06)]">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[28px] font-bold leading-none text-[#1d2430]">Book a Session</h2>
                <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#4f5965]">
                  <Video size={16} /> Zoom
                </span>
              </div>
              <div className="mt-5 border-t border-[#ccd3dd] pt-5">
                <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#4f5965]">Select Date</p>
                <button className="mt-3 flex h-16 w-full items-center justify-between rounded-xl border border-[#c6ced8] px-4 text-left">
                  <span className="inline-flex items-center gap-3 text-[18px]">
                    <CalendarDays size={22} className="text-[#6a7380]" /> Thursday, Oct 26
                  </span>
                  <ChevronDown size={20} className="text-[#6a7380]" />
                </button>

                <div className="mt-5 grid grid-cols-4 gap-3 text-center">
                  {[
                    { d: "Wed", n: "25", active: false },
                    { d: "Thu", n: "26", active: true },
                    { d: "Fri", n: "27", active: false },
                    { d: "Sat", n: "28", active: false },
                  ].map((day) => (
                    <button key={day.n} className={`rounded-xl px-2 py-3 ${day.active ? "bg-[#082c52] text-white" : "text-[#2f3741]"}`}>
                      <p className="text-[14px] font-semibold">{day.d}</p>
                      <p className="text-[20px] font-bold leading-none">{day.n}</p>
                    </button>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between">
                  <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#4f5965]">Available Slots</p>
                  <p className="text-[15px] text-[#4f5965]">pdt (local)</p>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {["09:00 AM", "10:30 AM", "01:00 PM", "02:00 PM"].map((slot, idx) => (
                    <button key={slot} className={`min-h-12 rounded-xl border text-[16px] font-semibold ${idx === 1 ? "border-[#153b66] bg-[#dbe5f8] text-[#123a67]" : idx === 3 ? "border-[#d9dee6] bg-[#f6f8fa] text-[#aeb6c1]" : "border-[#c6ced8] bg-white text-[#3f4a56]"}`}>
                      {slot}
                    </button>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-[#c6ced8] bg-[#f9fafc] p-5">
                  <div className="flex items-center justify-between text-[17px] text-[#2f3741]">
                    <span>1-on-1 Session</span>
                    <span className="font-semibold">$50.00</span>
                  </div>
                  <div className="my-4 border-t border-[#ccd3dd]" />
                  <div className="flex items-end justify-between">
                    <span className="text-[18px] font-semibold">Total</span>
                    <span className="font-display text-[30px] font-bold leading-none text-[#082c52]">$50.00</span>
                  </div>
                </div>

                <button className="mt-6 min-h-14 w-full rounded-xl bg-[#082c52] px-6 text-[18px] font-semibold text-white">Proceed to Secure Payment</button>
                <p className="mt-3 text-center text-[16px] text-[#6a7380]">You won't be charged yet.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-[#ccd3dd] bg-[#eef1f5] px-6 py-10 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-display text-[40px] font-bold leading-none text-[#082c52] lg:text-[42px]">Stride</div>
            <p className="mt-2 text-[15px] text-[#4f5965]">&copy; 2024 Stride Mentoring Marketplace. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold text-[#4f5965]">
            {["About Us", "Careers", "Privacy Policy", "Terms of Service", "Help Center"].map((item) => (
              <button key={item}>{item}</button>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
