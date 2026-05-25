import { Plus } from "lucide-react";
import { formatPrice } from "../../lib/formatters";
import type { Navigate, Service } from "../../types/domain";
import { Workspace } from "../../components/layout";
import { Badge, Button, Card, EmptyState, SectionHeader } from "../../components/ui";

export function MentorServices({ navigate, services }: { navigate: Navigate; services: Service[] }) {
  return (
    <Workspace navigate={navigate} active="Services">
      <section>
        <SectionHeader eyebrow="Mentor workspace" title="Services" description="Mentor membuat dan mengelola listing yang akan muncul di search." action={<Button><Plus size={16} /> Create Service</Button>} />
        <div className="grid gap-4">
          {services.slice(1).map((service) => (
            <Card key={service.id} className="grid gap-4 p-5 transition hover:-translate-y-1 lg:grid-cols-[1fr_auto_auto] lg:items-center">
              <div>
                <Badge tone="success">Active</Badge>
                <h2 className="mt-3 font-display text-xl font-extrabold text-stride-ink">{service.title}</h2>
                <p className="mt-1 text-sm leading-6 text-[#5a6a80]">{service.description}</p>
              </div>
              <div className="text-left lg:text-right"><p className="font-display font-black text-stride-ink">{formatPrice(service.price)}</p><p className="text-sm text-[#8a9ab0]">{service.duration}</p></div>
              <Button variant="outline">Edit</Button>
            </Card>
          ))}
        </div>
        <EmptyState title="Belum ada draft service" description="Draft service mentor akan muncul di sini sebelum diaktifkan." />
      </section>
    </Workspace>
  );
}
