import { formatPrice } from "../../lib/formatters";
import type { Service } from "../../types/domain";
import { Button, Card } from "../ui";

export function BookingSummary({ service, cta, onClick }: { service: Service; cta: string; onClick: () => void }) {
  return (
    <Card className="h-fit p-6">
      <h2 className="font-display text-xl font-extrabold text-stride-ink">Ringkasan service</h2>
      <p className="mt-3 font-bold text-stride-ink">{service.title}</p>
      <p className="text-sm text-[#5a6a80]">{service.mentor} • {service.duration}</p>
      <div className="my-5 border-t border-[#e8edf2]" />
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">Total</span>
        <b className="text-2xl text-stride-ink">{formatPrice(service.price)}</b>
      </div>
      <Button className="mt-6 w-full" onClick={onClick}>{cta}</Button>
    </Card>
  );
}
