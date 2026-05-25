import { api } from "../../lib/api-client";
import { normalizeService, unwrapList } from "../../lib/api-normalizers";
import type { Service } from "../../types/domain";

export async function getServices() {
  const payload = await api.get<unknown>("/services");
  return unwrapList<unknown>(payload).map(normalizeService).filter((service): service is Service => Boolean(service.id));
}
