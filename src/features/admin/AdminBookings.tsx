import type { Booking, Navigate } from "../../types/domain";
import { Workspace } from "../../components/layout";
import { Card, SectionHeader, StatusBadge } from "../../components/ui";

export function AdminBookings({ navigate, bookings }: { navigate: Navigate; bookings: Booking[] }) {
  return (
    <Workspace navigate={navigate} active="Admin">
      <SectionHeader eyebrow="Admin ops" title="Booking Operations" description="Melihat status payment, refund, dan dispute tanpa mengubah state palsu dari frontend." />
      <div className="grid gap-4">
        {bookings.map((booking) => (
          <Card key={booking.id} className="grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="font-display text-xl font-extrabold text-stride-ink">{booking.id}</h2>
              <p className="text-sm text-[#5a6a80]">{booking.service.title} • {booking.schedule}</p>
            </div>
            <StatusBadge status={booking.status} />
          </Card>
        ))}
      </div>
    </Workspace>
  );
}
