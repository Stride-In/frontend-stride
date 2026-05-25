import type { Booking, Navigate } from "../../types/domain";
import { Shell } from "../../components/layout";
import { Button, Card, EmptyState, ErrorState, LoadingState, SectionHeader, StatusBadge } from "../../components/ui";

export function MyBookings({
  navigate,
  openBooking,
  bookings,
  loading,
  error,
}: {
  navigate: Navigate;
  openBooking: (booking: Booking) => void;
  bookings: Booking[];
  loading: boolean;
  error: string | null;
}) {
  return (
    <Shell navigate={navigate} active="My Bookings">
      <section className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8 lg:px-12">
        <SectionHeader eyebrow="Mentee workspace" title="My Bookings" description="Satu pusat status agar user selalu paham next action." action={<Button onClick={() => navigate("search")}>Book another session</Button>} />
        <div className="mb-5">
          {loading && <LoadingState />}
          {error && <ErrorState message={`Backend fallback: ${error}`} />}
          {!loading && !error && bookings.length === 0 && <EmptyState title="Belum ada booking" description="Booking dari backend akan muncul di sini setelah user membuat sesi." />}
        </div>
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <Card key={booking.id} className="grid gap-4 p-5 transition hover:-translate-y-1 md:grid-cols-[1fr_auto_auto] md:items-center">
              <div>
                <p className="text-sm font-bold text-stride-ink">{booking.id}</p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-stride-ink">{booking.service.title}</h2>
                <p className="text-sm text-[#5a6a80]">{booking.service.mentor} • {booking.schedule}</p>
              </div>
              <StatusBadge status={booking.status} />
              <Button variant="outline" onClick={() => openBooking(booking)}>Open detail</Button>
            </Card>
          ))}
        </div>
      </section>
    </Shell>
  );
}
