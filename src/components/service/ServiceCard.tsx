import { Star } from "lucide-react";
import { formatPrice } from "../../lib/formatters";
import type { Service } from "../../types/domain";
import { Badge, Button, Card } from "../ui";
import { MentorPortrait } from "../mentor/MentorPortrait";

export function ServiceCard({ service, onOpen }: { service: Service; onOpen: (service: Service) => void }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0 transition hover:-translate-y-1">
      <div className="relative bg-[#f0f4f8] p-4">
        <MentorPortrait className="h-56" compact />
        <Badge tone={service.approved ? "success" : "warning"}>{service.approved ? "Approved" : "Pending"}</Badge>
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-black text-stride-ink shadow-stride">
          <Star size={15} className="fill-[#F59E0B] text-[#F59E0B]" /> {service.rating}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-extrabold text-stride-ink">{service.title}</h3>
        <p className="mt-2 text-sm font-semibold text-[#5a6a80]">{service.mentor} • {service.category}</p>
        <p className="mt-3 flex-1 text-sm leading-6 text-[#5a6a80]">{service.description}</p>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#e8edf2] pt-4">
          <div>
            <p className="text-[10px] uppercase text-[#8a9ab0]">Session from</p>
            <p className="font-display text-xl font-extrabold text-stride-ink">{formatPrice(service.price)}</p>
            <p className="text-xs text-[#8a9ab0]">{service.duration}</p>
          </div>
          <Button variant="outline" onClick={() => onOpen(service)}>Details</Button>
        </div>
      </div>
    </Card>
  );
}
