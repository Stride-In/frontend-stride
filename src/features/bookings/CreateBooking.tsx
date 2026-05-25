import type { Navigate, Service } from "../../types/domain";
import { Shell, FormPage } from "../../components/layout";
import { BookingSummary } from "../../components/service";
import { Card, ErrorState, Field, Input, Textarea } from "../../components/ui";

export function CreateBooking({ service, navigate }: { service: Service; navigate: Navigate }) {
  return (
    <Shell navigate={navigate} active="My Bookings">
      <FormPage title="Create Booking" description="Isi konteks masalah dan jadwal manual. Frontend tidak menganggap request mentor-actionable sebelum payment confirmed.">
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <Card className="space-y-5 p-6">
            <Field label="Preferred schedule"><Input type="datetime-local" defaultValue="2026-05-14T09:00" /></Field>
            <Field label="Problem notes" helper="Wajib diisi agar mentor bisa mempersiapkan sesi.">
              <Textarea defaultValue="Saya ingin memperbaiki cara menjelaskan project React saat interview dan menata portfolio agar lebih mudah dipahami recruiter." />
            </Field>
            <ErrorState message="Contoh validasi: problem notes wajib diisi minimal 20 karakter." />
          </Card>
          <BookingSummary service={service} cta="Lanjut payment" onClick={() => navigate("payment")} />
        </div>
      </FormPage>
    </Shell>
  );
}
