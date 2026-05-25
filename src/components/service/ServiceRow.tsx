import { Star } from "lucide-react";
import { formatPrice } from "../../lib/formatters";
import type { Service } from "../../types/domain";
import { Badge, Button, Card } from "../ui";
import { MentorPortrait } from "../mentor/MentorPortrait";

export function ServiceRow({ service, onOpen }: { service: Service; onOpen: (service: Service) => void }) {
  return (
    <Card className="grid gap-5 overflow-hidden p-0 transition hover:-translate-y-1 lg:grid-cols-[180px_1fr_auto] lg:items-center">
      <div className="h-full bg-[#f0f4f8] p-4">
        <MentorPortrait className="h-44" compact />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2 px-5 pt-5 lg:px-0 lg:pt-0">
          <Badge>{service.category}</Badge>
          <Badge tone="success">Approved mentor</Badge>
          <span className="text-sm font-bold text-[#8a9ab0]">{service.duration}</span>
        </div>
        <div className="px-5 pb-5 lg:px-0 lg:pb-0">
          <h2 className="mt-3 font-display text-2xl font-extrabold text-stride-ink">{service.title}</h2>
          <p className="mt-2 text-sm font-semibold text-[#5a6a80]">{service.mentor} • {service.role}</p>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#5a6a80]">{service.description}</p>
        </div>
      </div>
      <div className="min-w-52 p-5 lg:text-right">
        <p className="font-display text-2xl font-black text-stride-ink">{formatPrice(service.price)}</p>
        <p className="mt-1 flex items-center gap-1 text-sm font-bold text-stride-ink lg:justify-end">
          <Star size={15} className="fill-[#F59E0B] text-[#F59E0B]" /> {service.rating}
        </p>
        <Button className="mt-4 w-full" onClick={() => onOpen(service)}>View service</Button>
      </div>
    </Card>
  );
}
