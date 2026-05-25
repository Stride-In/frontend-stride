import type { Navigate, Service } from "../../types/domain";
import { Shell, FormPage } from "../../components/layout";
import { BookingSummary } from "../../components/service";
import { Button, Card, StatusBadge } from "../../components/ui";

export function PaymentConfirmation({ service, navigate }: { service: Service; navigate: Navigate }) {
  return (
    <Shell navigate={navigate} active="My Bookings">
      <FormPage title="Payment Confirmation" description="Payment mengikuti backend. Jika backend mengembalikan payment URL, frontend bisa redirect dari step ini.">
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <Card className="p-6">
            <StatusBadge status="pending_payment" />
            <h2 className="mt-4 font-display text-2xl font-extrabold text-stride-ink">Instruksi pembayaran mock/manual</h2>
            <p className="mt-3 text-sm leading-7 text-[#5a6a80]">Selesaikan pembayaran sesuai instruksi provider. Setelah backend mengonfirmasi status paid, booking berpindah ke "Menunggu konfirmasi mentor".</p>
            <div className="mt-5 rounded-2xl border border-[#e8edf2] bg-[#f5f7fa] p-4 text-sm text-[#5a6a80]">
              Provider reference: <b>PAY-DEMO-2048</b>
            </div>
            <Button className="mt-6" onClick={() => navigate("bookings")}>Cek status booking</Button>
          </Card>
          <BookingSummary service={service} cta="Back to detail" onClick={() => navigate("service")} />
        </div>
      </FormPage>
    </Shell>
  );
}
