import { useMemo, useState } from "react";
import { Check, SlidersHorizontal, Star } from "lucide-react";
import { useAppSelector } from "../../app/hooks";
import { Navbar } from "../../components/layout";
import type { Navigate, Service } from "../../types/domain";

const mentors = [
  {
    name: "David Chen",
    role: "Senior Frontend Engineer at Vercel",
    summary: "Expert in Next.js App Router, Auth.js, and server actions. I've helped over 50 devs migrate complex auth flows.",
    tags: ["Next.js", "Auth.js", "React"],
    price: "$65",
    priceValue: 65,
    duration: "45 min",
    rating: 5,
    availability: ["Today", "This Week"],
    badge: "Top Rated",
    avatar: "/auth-hero-collaboration.png",
    primary: true,
  },
  {
    name: "Sarah Jenkins",
    role: "Lead Fullstack at Stripe",
    summary: "Specializing in secure authentication patterns, OAuth integrations, and session management...",
    tags: ["Security", "Next.js", "OAuth"],
    price: "$90",
    priceValue: 90,
    duration: "60 min",
    rating: 4.9,
    availability: ["This Week", "Weekends"],
    badge: "4.9 (120)",
    avatar: "/auth-hero-collaboration.png",
    primary: false,
  },
  {
    name: "Marcus Thorne",
    role: "Indie Hacker & Consultant",
    summary: "I build SaaS boilerplates. I can teach you the fastest way to set up Clerk or Supabase Auth in...",
    tags: ["Supabase", "Clerk"],
    price: "$45",
    priceValue: 45,
    duration: "30 min",
    rating: 4.8,
    availability: ["Today", "Weekends"],
    badge: "4.8 (45)",
    avatar: "/auth-hero-collaboration.png",
    primary: false,
  },
  {
    name: "Aisha Patel",
    role: "Staff Engineer at GitHub",
    summary: "Deep dives into NextAuth.js internals, custom adapters, and edge-compatible JWT strategies....",
    tags: ["NextAuth.js", "Edge Functions"],
    price: "$120",
    priceValue: 120,
    duration: "60 min",
    rating: 5,
    availability: ["This Week"],
    badge: "Top Rated",
    avatar: "/auth-hero-collaboration.png",
    primary: false,
  },
];

function MentorCard({ mentor, onOpenProfile }: { mentor: (typeof mentors)[number]; onOpenProfile: () => void }) {
  const topRated = mentor.badge === "Top Rated";

  return (
    <article className="rounded-2xl border border-[#c6ced8] bg-white p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-4">
          <img src={mentor.avatar} alt="" className="h-20 w-20 rounded-full border border-[#c6ced8] object-cover" />
          <div>
            <h3 className="font-display text-2xl font-bold leading-none text-[#082c52]">{mentor.name}</h3>
            <p className="mt-2 text-base text-[#4f5965]">{mentor.role}</p>
          </div>
        </div>
        <span className={`inline-flex items-center gap-1 rounded-[4px] px-2.5 py-1 text-base font-bold whitespace-nowrap shrink-0 ${topRated ? "bg-[#123a67] text-white" : "bg-[#edf1f5] text-[#4f5965]"}`}>
          <Star size={12} className={`${topRated ? "text-[#80b8ff]" : "text-[#0d8598]"} fill-current`} />
          {mentor.badge}
        </span>
      </div>

      <p className="mt-5 text-base leading-8 text-[#2f3741]">{mentor.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {mentor.tags.map((tag) => (
          <span key={tag} className="rounded-[8px] border border-[#c6ced8] bg-[#f3f5f8] px-3 py-1 text-sm font-semibold text-[#566170]">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 border-t border-[#c6ced8] pt-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-[34px] font-bold leading-none text-[#082c52]">
            {mentor.price}
            <span className="ml-2 font-sans text-base font-semibold text-[#4f5965]">/ {mentor.duration}</span>
          </p>
          <button onClick={onOpenProfile} className={`min-h-11 rounded-[14px] px-6 text-base font-bold ${mentor.primary ? "bg-[#123a67] text-white" : "border border-[#1f4570] bg-white text-[#153a62]"}`}>
            View Profile
          </button>
        </div>
      </div>
    </article>
  );
}

export function SearchPage({
  navigate,
}: {
  navigate: Navigate;
  openService: (service: Service) => void;
  services: Service[];
  loading: boolean;
  error: string | null;
}) {
  const searchQuery = useAppSelector((state) => state.ui.homeSearchQuery);
  const [minPrice, setMinPrice] = useState(20);
  const [maxPrice, setMaxPrice] = useState(150);
  const [availability, setAvailability] = useState<string[]>(["Today", "This Week", "Weekends"]);
  const [minRating, setMinRating] = useState<4.5 | 5>(4.5);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      const searchableText = [mentor.name, mentor.role, mentor.summary, ...mentor.tags].join(" ").toLowerCase();
      const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
      const matchesPrice = mentor.priceValue >= minPrice && mentor.priceValue <= maxPrice;
      const matchesAvailability = availability.length === 0 || availability.some((item) => mentor.availability.includes(item));
      const matchesRating = mentor.rating >= minRating;
      return matchesQuery && matchesPrice && matchesAvailability && matchesRating;
    });
  }, [availability, maxPrice, minPrice, minRating, normalizedQuery]);

  const toggleAvailability = (label: string) => {
    setAvailability((current) => (current.includes(label) ? current.filter((item) => item !== label) : [...current, label]));
  };

  return (
    <main className="min-h-screen bg-[#eef1f5] text-[#082c52]">
      <Navbar navigate={navigate} active="Find a Mentor" />

      <section className="mx-auto max-w-[1360px] px-5 py-10 sm:px-8 lg:px-10">
        {searchQuery.trim() && (
          <div>
            <h1 className="font-display text-[42px] font-bold leading-tight lg:text-[58px]">
              Results for "{searchQuery.trim()}"
            </h1>
            <p className="mt-4 text-lg text-[#4f5965]">
              Showing {filteredMentors.length} top-rated engineering {filteredMentors.length === 1 ? "mentor" : "mentors"} available to help.
            </p>
          </div>
        )}

        <div className={`${searchQuery.trim() ? "mt-8" : "mt-0"} grid gap-6 lg:grid-cols-[340px_1fr]`}>
          <aside className="h-fit rounded-2xl border border-[#c6ced8] bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#c6ced8] pb-4">
              <h2 className="font-display text-[32px] font-bold leading-none">Filters</h2>
              <SlidersHorizontal size={26} className="text-[#6a7280]" />
            </div>

            <div className="mt-6">
              <p className="text-lg font-semibold text-[#2f3741]">Price Range (per session)</p>
              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                <label className="rounded-[8px] border border-[#c6ced8] bg-[#f6f8fa] px-3 py-2">
                  <span className="sr-only">Minimum price</span>
                  <span className="flex items-center justify-center gap-1 text-lg text-[#2f3741]">
                    $
                    <input
                      type="number"
                      min={0}
                      max={maxPrice}
                      value={minPrice}
                      onChange={(event) => setMinPrice(Math.max(0, Number(event.target.value) || 0))}
                      className="w-14 bg-transparent text-center outline-none"
                    />
                  </span>
                </label>
                <span className="text-[#6a7280]">-</span>
                <label className="rounded-[8px] border border-[#c6ced8] bg-[#f6f8fa] px-3 py-2">
                  <span className="sr-only">Maximum price</span>
                  <span className="flex items-center justify-center gap-1 text-lg text-[#2f3741]">
                    $
                    <input
                      type="number"
                      min={minPrice}
                      value={maxPrice}
                      onChange={(event) => setMaxPrice(Math.max(minPrice, Number(event.target.value) || minPrice))}
                      className="w-16 bg-transparent text-center outline-none"
                    />
                  </span>
                </label>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-lg font-semibold text-[#2f3741]">Availability</p>
              <div className="mt-3 space-y-2.5">
                {["Today", "This Week", "Weekends"].map((label) => {
                  const active = availability.includes(label);
                  return (
                  <label key={label} className="flex cursor-pointer items-center gap-3 text-[17px] text-[#4f5965]">
                    <input className="sr-only" type="checkbox" checked={active} onChange={() => toggleAvailability(label)} />
                    <span className={`grid h-7 w-7 place-items-center rounded-[8px] border ${active ? "border-[#0f3662] bg-[#0f3662] text-white" : "border-[#c6ced8] bg-white text-transparent"}`}>
                      <Check size={15} />
                    </span>
                    {label}
                  </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-lg font-semibold text-[#2f3741]">Mentor Rating</p>
              <div className="mt-3 space-y-2.5">
                <label className="flex cursor-pointer items-center gap-3 text-[17px] text-[#4f5965]">
                  <input className="sr-only" type="radio" name="mentor-rating" checked={minRating === 5} onChange={() => setMinRating(5)} />
                  <span className={`h-7 w-7 rounded-full bg-white ${minRating === 5 ? "border-[8px] border-[#0f3662]" : "border border-[#c6ced8]"}`} />
                  <span className="flex text-[#0f3662]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} size={14} className="fill-current" />
                    ))}
                  </span>
                  <span>5.0</span>
                </label>
                <label className="flex cursor-pointer items-center gap-3 text-[17px] text-[#4f5965]">
                  <input className="sr-only" type="radio" name="mentor-rating" checked={minRating === 4.5} onChange={() => setMinRating(4.5)} />
                  <span className={`h-7 w-7 rounded-full bg-white ${minRating === 4.5 ? "border-[8px] border-[#0f3662]" : "border border-[#c6ced8]"}`} />
                  <span>4.5 & up</span>
                </label>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {filteredMentors.map((mentor) => (
                <MentorCard key={mentor.name} mentor={mentor} onOpenProfile={() => navigate("mentorProfile")} />
              ))}
            </div>

            {filteredMentors.length === 0 && (
              <section className="rounded-2xl border border-dashed border-[#c6ced8] bg-white px-8 py-12 text-center">
                <p className="font-display text-[32px] font-bold text-[#082c52]">No mentors match these filters</p>
                <p className="mx-auto mt-3 max-w-[620px] text-base leading-7 text-[#4f5965]">Try widening the price range, selecting more availability options, or using a broader search term.</p>
              </section>
            )}

            <section className="rounded-2xl border border-dashed border-[#c6ced8] bg-[#f2f5f8] px-8 py-12 text-center">
              <p className="font-display text-[42px] font-bold leading-none text-[#082c52]">Can't find a mentor for this skill?</p>
              <p className="mx-auto mt-4 max-w-[760px] text-lg leading-8 text-[#4f5965]">
                We're constantly expanding our network. Let us know exactly what you're looking for, and we'll try to source a mentor for you.
              </p>
              <button className="mt-7 min-h-11 rounded-[14px] border border-[#1f4570] bg-white px-7 text-base font-bold text-[#153a62]">Request a Topic</button>
            </section>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#cfd6df] bg-[#eef1f5] px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-display text-[30px] font-bold leading-none text-[#082c52]">Stride</div>
            <p className="mt-2 text-[15px] text-[#4f5965]">&copy; 2024 Stride Mentoring Marketplace. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold text-[#4f5965]">
            {["About Us", "Careers", "Privacy Policy", "Terms of Service", "Help Center"].map((item) => (
              <button key={item} className="underline underline-offset-4">
                {item}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
