import type { Booking, Navigate } from "../../types/domain";
import { Workspace } from "../../components/layout";
import { Button, Card, SectionHeader, StatusBadge } from "../../components/ui";

export function MentorRequests({ navigate, bookings }: { navigate: Navigate; bookings: Booking[] }) {
  return (
    <Workspace navigate={navigate} active="Requests">
      <section>
        <SectionHeader eyebrow="Paid requests only" title="Booking Requests" description="Mentor hanya melihat request yang sudah dibayar dan perlu ditindaklanjuti." />
        <div className="grid gap-4">
          {bookings.filter((booking) => booking.status === "paid_pending_mentor" || booking.status === "accepted").map((booking) => (
            <Card key={booking.id} className="p-5 transition hover:-translate-y-1">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <StatusBadge status={booking.status} />
                  <h2 className="mt-3 font-display text-xl font-extrabold text-stride-ink">{booking.service.title}</h2>
                  <p className="mt-1 text-sm text-[#5a6a80]">{booking.schedule} • Problem notes tersedia</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">Reject</Button>
                  <Button>Accept + Send Link</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </Workspace>
  );
}
