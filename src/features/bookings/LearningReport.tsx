import type { Booking, Navigate } from "../../types/domain";
import { Shell, FormPage } from "../../components/layout";
import { Card } from "../../components/ui";

function ReportBlock({ title, body }: { title: string; body: string }) {
  return <div className="mt-6 rounded-2xl bg-[#f5f7fa] p-5"><h3 className="font-display font-extrabold text-stride-ink">{title}</h3><p className="mt-2 text-sm leading-7 text-[#5a6a80]">{body}</p></div>;
}

export function LearningReport({ booking, navigate }: { booking: Booking; navigate: Navigate }) {
  return (
    <Shell navigate={navigate} active="My Bookings">
      <FormPage title="Digital Learning Report" description="Penutup resmi sesi MVP yang bisa dibaca mentee setelah mentor submit report.">
        <Card className="p-6">
          <h2 className="font-display text-2xl font-black text-stride-ink">{booking.service.title}</h2>
          <ReportBlock title="Problems discussed" body="Portfolio sudah memiliki visual yang kuat, tetapi narasi case study belum menjelaskan konteks, trade-off, dan dampak keputusan." />
          <ReportBlock title="Solution / feedback given" body="Gunakan format context, decision, execution, result. Pindahkan screenshot proses ke dekat keputusan desain atau teknis yang relevan." />
          <ReportBlock title="Next steps" body="Rewrite dua case study utama, tambahkan metric atau evidence, lalu lakukan review ulang selama 15 menit." />
        </Card>
      </FormPage>
    </Shell>
  );
}
