import type { Booking, BookingStatus, Service } from "../types/domain";

type UnknownRecord = Record<string, unknown>;

const asRecord = (value: unknown): UnknownRecord => (value && typeof value === "object" ? (value as UnknownRecord) : {});
const asString = (value: unknown, fallback = "") => (typeof value === "string" && value.trim() ? value : fallback);
const asNumber = (value: unknown, fallback = 0) => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.replace(/[^\d.-]/g, ""));
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
};

export function unwrapList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  const record = asRecord(payload);
  for (const key of ["items", "services", "bookings", "data", "results"]) {
    const value = record[key];
    if (Array.isArray(value)) return value as T[];
  }
  return [];
}

export function normalizeService(raw: unknown): Service {
  const record = asRecord(raw);
  const mentor = asRecord(record.mentor);
  const skills = record.skills ?? record.tags ?? record.categories;

  return {
    id: asString(record.id ?? record._id ?? record.serviceId, crypto.randomUUID()),
    title: asString(record.title ?? record.name, "Untitled Service"),
    mentor: asString(mentor.name ?? record.mentorName ?? record.mentorDisplayName, "Stride Mentor"),
    role: asString(mentor.role ?? mentor.title ?? record.mentorRole ?? record.role, "Approved Mentor"),
    category: asString(record.category ?? record.topic ?? record.skill, "General"),
    description: asString(record.description ?? record.shortDescription ?? record.summary, "Sesi mentoring 1-on-1 dengan mentor terverifikasi."),
    outcome: asString(record.outcome ?? record.expectedOutcome ?? record.output, "Digital Learning Report dan action plan setelah sesi."),
    price: asNumber(record.price ?? record.priceAmount ?? record.amount),
    duration: asString(record.duration ?? record.durationLabel ?? (record.durationMinutes ? `${record.durationMinutes} menit` : undefined), "60 menit"),
    rating: asNumber(record.rating ?? record.averageRating, 4.8),
    approved: Boolean(record.approved ?? record.isApproved ?? record.mentorApproved ?? true),
    skills: Array.isArray(skills) ? skills.map((skill) => String(skill)) : [],
  };
}

export function normalizeBooking(raw: unknown, services: Service[]): Booking {
  const record = asRecord(raw);
  const nestedService = record.service ? normalizeService(record.service) : undefined;
  const serviceId = asString(record.serviceId ?? record.service_id);
  const service = nestedService ?? services.find((item) => item.id === serviceId) ?? services[0];
  const status = asString(record.status, "pending_payment") as BookingStatus;

  return {
    id: asString(record.id ?? record._id ?? record.bookingId, "BK-DEMO"),
    service,
    status,
    schedule: asString(record.schedule ?? record.scheduledAt ?? record.startTime, "Jadwal belum dipilih"),
    meetingLink: asString(record.meetingLink ?? record.meetingUrl ?? record.callUrl, ""),
  };
}
