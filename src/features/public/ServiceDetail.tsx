import { Clock, Star, UserRound } from "lucide-react";
import { formatPrice } from "../../lib/formatters";
import type { Navigate, Service } from "../../types/domain";
import { Shell } from "../../components/layout";
import { Badge, Button, Card } from "../../components/ui";
import { MentorPortrait } from "../../components/mentor/MentorPortrait";
import { InfoBlock } from "./components/InfoBlock";

export function ServiceDetail({ service, navigate }: { service: Service; navigate: Navigate }) {
  return (
    <Shell navigate={navigate} active="Search">
      <section className="mx-auto grid max-w-[1100px] gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_340px] lg:px-12">
        <Card className="overflow-hidden p-0">
          <div className="grid lg:grid-cols-[300px_1fr]">
            <div className="flex flex-col gap-4 bg-[#f0f4f8] p-6">
              <MentorPortrait className="h-full min-h-[360px]" />
              <Button variant="outline" className="w-full" onClick={() => navigate("mentorProfile")}>View Mentor Profile</Button>
            </div>
            <div className="p-6 sm:p-8">
              <Badge tone="success">{service.approved ? "Mentor approved" : "Pending approval"}</Badge>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-black tracking-[-0.03em] text-stride-ink">{service.title}</h1>
              <p className="mt-4 text-[15px] leading-7 text-[#5a6a80]">{service.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">{service.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}</div>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <InfoBlock icon={<UserRound />} label="Mentor" value={service.mentor} helper={service.role} />
                <InfoBlock icon={<Clock />} label="Durasi" value={service.duration} helper="Meeting eksternal" />
                <InfoBlock icon={<Star />} label="Rating" value={String(service.rating)} helper="Verified review" />
              </div>
              <div className="mt-8 rounded-2xl bg-[#f5f7fa] p-5">
                <h2 className="font-display text-xl font-extrabold text-stride-ink">Ekspektasi output sesi</h2>
                <p className="mt-2 text-sm leading-7 text-[#5a6a80]">{service.outcome}</p>
              </div>
            </div>
          </div>
        </Card>
        <Card className="h-fit p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8a9ab0]">Session price</p>
          <p className="mt-2 font-display text-3xl font-black text-stride-ink">{formatPrice(service.price)}</p>
          <p className="mt-2 text-sm text-[#5a6a80]">{service.duration} • Digital Learning Report included</p>
          <Button className="mt-6 w-full" onClick={() => navigate("booking")}>Book Session</Button>
          <Button variant="outline" className="mt-3 w-full" onClick={() => navigate("search")}>Back to Search</Button>
        </Card>
      </section>
    </Shell>
  );
}
