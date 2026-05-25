import { api } from "../../lib/api-client";
import { normalizeBooking, unwrapList } from "../../lib/api-normalizers";
import type { Service } from "../../types/domain";

export async function getBookings(services: Service[]) {
  const payload = await api.get<unknown>("/bookings");
  return unwrapList<unknown>(payload).map((item) => normalizeBooking(item, services));
}
