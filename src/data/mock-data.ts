import type { Booking, BookingStatus, Service } from "../types/domain";

export const services: Service[] = [
  {
    id: "svc-english-speaking",
    title: "Daily English Conversation Review",
    mentor: "Emma Richardson",
    role: "Senior English Tutor",
    category: "English",
    description:
      "Sesi 1-on-1 untuk memperbaiki kelancaran berbicara, struktur jawaban, dan confidence dalam percakapan profesional.",
    outcome: "Rencana latihan 7 hari, koreksi pronunciation utama, dan Digital Learning Report.",
    price: 300000,
    duration: "60 menit",
    rating: 5,
    approved: true,
    skills: ["Speaking", "Pronunciation", "Professional English"],
  },
  {
    id: "svc-react-review",
    title: "React Portfolio Review",
    mentor: "Elena Thorne",
    role: "Product Design Mentor",
    category: "Frontend",
    description:
      "Review portfolio React dari sisi struktur komponen, user flow, visual hierarchy, dan kesiapan interview.",
    outcome: "Prioritas perbaikan portfolio, contoh rewrite case study, dan next action teknis.",
    price: 350000,
    duration: "75 menit",
    rating: 4.9,
    approved: true,
    skills: ["React", "Portfolio", "UI Review"],
  },
  {
    id: "svc-express-postgres",
    title: "Express.js PostgreSQL Debugging",
    mentor: "Julian Vesper",
    role: "Backend Systems Architect",
    category: "Backend",
    description:
      "Bantu bedah bug API, auth, query PostgreSQL, dan struktur service supaya backend lebih siap produksi.",
    outcome: "Root cause issue, patch plan, dan checklist hardening API.",
    price: 400000,
    duration: "90 menit",
    rating: 4.8,
    approved: true,
    skills: ["Express.js", "PostgreSQL", "API"],
  },
];

export const bookingStatusLabels: Record<BookingStatus, string> = {
  pending_payment: "Menunggu pembayaran",
  paid_pending_mentor: "Menunggu konfirmasi mentor",
  accepted: "Sesi diterima",
  rejected: "Ditolak mentor",
  refund_pending: "Refund sedang diproses",
  refunded: "Refund selesai",
  report_submitted: "Laporan sudah dikirim",
  completed: "Sesi selesai",
  disputed: "Dalam peninjauan",
};

export const bookingNextActions: Record<BookingStatus, string> = {
  pending_payment: "Lanjutkan pembayaran agar mentor bisa menerima request.",
  paid_pending_mentor: "Tunggu mentor menerima request dan mengirim meeting link.",
  accepted: "Buka meeting link saat sesi dimulai.",
  rejected: "Tunggu proses refund atau buat booking baru.",
  refund_pending: "Refund sedang diproses oleh ops.",
  refunded: "Booking sudah direfund.",
  report_submitted: "Baca Digital Learning Report dari mentor.",
  completed: "Baca Digital Learning Report.",
  disputed: "Tunggu peninjauan admin.",
};

export const bookings: Booking[] = [
  {
    id: "BK-2048",
    service: services[0],
    status: "accepted",
    schedule: "14 Mei 2026, 09:00",
    meetingLink: "https://meet.google.com/stride-demo",
  },
  { id: "BK-2032", service: services[1], status: "paid_pending_mentor", schedule: "16 Mei 2026, 13:30" },
  { id: "BK-1984", service: services[2], status: "report_submitted", schedule: "28 April 2026, 19:00" },
];
