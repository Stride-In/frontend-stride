import { ArrowRight, BadgeCheck } from "lucide-react";
import { Navbar } from "../../components/layout";
import type { Navigate } from "../../types/domain";

export function BecomeMentorPage({ navigate }: { navigate: Navigate }) {
  return (
    <main className="min-h-screen bg-[#f6f8fa] text-[#082c52]">
      <Navbar navigate={navigate} active="Become a Mentor" />

      <section className="border-b border-[#ccd3dd]">
        <div className="mx-auto grid min-h-[calc(100vh-75px-112px)] max-w-[1440px] items-center gap-14 px-6 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:px-12">
          <div>
            <h1 className="font-display text-[44px] font-bold leading-[1.12] text-[#082c52] sm:text-[56px] lg:text-[64px]">
              Turn your expertise into impact
            </h1>
            <p className="mt-8 max-w-[620px] text-[22px] leading-[1.55] text-[#4f5965]">
              Join an elite network of professionals. Share your knowledge, set your own rates, and help ambitious individuals achieve their career goals on Stride.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button onClick={() => navigate("signup")} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-[8px] bg-[#082c52] px-8 text-[18px] font-bold text-white">
                Apply to Mentor <ArrowRight size={20} />
              </button>
              <button onClick={() => navigate("search")} className="inline-flex min-h-14 items-center justify-center rounded-[8px] border border-[#082c52] px-8 text-[18px] font-bold text-[#082c52]">
                Learn More
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[18px] border border-[#ccd3dd] bg-white shadow-[0_18px_40px_rgba(8,44,82,0.13)]">
              <img src="/professionals-collaborating.png" alt="Professional mentor working remotely" className="h-[360px] w-full object-cover object-center sm:h-[440px] lg:h-[560px]" />
            </div>
            <div className="absolute inset-x-6 bottom-6 rounded-[16px] bg-white/90 p-6 shadow-[0_18px_48px_rgba(8,44,82,0.18)] backdrop-blur-md sm:inset-x-10">
              <div className="flex items-center gap-5">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-[#10c7e8] text-[#082c52]">
                  <BadgeCheck size={30} className="fill-[#082c52] text-[#10c7e8]" />
                </div>
                <div>
                  <p className="text-[20px] font-bold text-[#1f2732]">Verified Mentor</p>
                  <p className="mt-1 text-[18px] text-[#4f5965]">Just completed a session</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#f1f3f5] px-6 py-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="font-display text-[30px] font-bold text-[#082c52]">Stride</div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold text-[#4f5965]">
            {["About Us", "Privacy Policy", "Help Center"].map((item) => (
              <button key={item}>{item}</button>
            ))}
          </div>
          <p className="text-[15px] text-[#4f5965]">&copy; 2024 Stride Mentorship. Professional development through expert guidance.</p>
        </div>
      </footer>
    </main>
  );
}
