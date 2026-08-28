import { apiFetch } from "./api";
import { Facility } from "../types/facility";

export const facilityService = {
  list: (slug: string) =>
    apiFetch<Facility[]>(`/directory/schools/${slug}/facilities`),
};
