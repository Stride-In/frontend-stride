import { bookingNextActions, bookingStatusLabels } from "../../data/mock-data";
import type { Booking, BookingStatus, Navigate } from "../../types/domain";
import { Shell } from "../../components/layout";
import { Button, Card, StatusBadge } from "../../components/ui";

export function BookingDetail({ booking, navigate }: { booking: Booking; navigate: Navigate }) {
  const timeline: BookingStatus[] = ["pending_payment", "paid_pending_mentor", "accepted", "report_submitted"];

  return (
    <Shell navigate={navigate} active="My Bookings">
      <section className="mx-auto grid max-w-[1100px] gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_340px] lg:px-12">
        <Card className="p-6">
          <StatusBadge status={booking.status} />
          <h1 className="mt-4 font-display text-3xl font-black text-stride-ink">{booking.service.title}</h1>
          <p className="mt-2 text-[#5a6a80]">{booking.service.mentor} • {booking.schedule}</p>
          <div className="mt-8 space-y-4">
            {timeline.map((status, index) => (
              <div key={status} className="flex gap-4">
                <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${timeline.indexOf(booking.status) >= index ? "bg-stride-ink text-white" : "bg-white text-slate-400 ring-1 ring-stride-line"}`}>{index + 1}</div>
                <div>
                  <p className="font-black text-stride-ink">{bookingStatusLabels[status]}</p>
                  <p className="text-sm text-slate-600">{bookingNextActions[status]}</p>
                </div>
              </div>
            ))}
          </div>
          {booking.meetingLink && <div className="mt-8 rounded-2xl bg-[#f5f7fa] p-5"><p className="font-black text-stride-ink">Meeting link</p><a className="mt-2 inline-flex font-bold text-stride-navy underline" href={booking.meetingLink}>{booking.meetingLink}</a></div>}
        </Card>
        <Card className="h-fit p-6">
          <h2 className="font-display text-xl font-extrabold text-stride-ink">Next action</h2>
          <p className="mt-3 text-sm leading-7 text-[#5a6a80]">{bookingNextActions[booking.status]}</p>
          {booking.status === "report_submitted" && <Button className="mt-5 w-full" onClick={() => navigate("report")}>Read Report</Button>}
          <Button variant="outline" className="mt-3 w-full" onClick={() => navigate("bookings")}>Back to bookings</Button>
        </Card>
      </section>
    </Shell>
  );
}
