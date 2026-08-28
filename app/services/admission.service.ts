import { apiFetch } from "./api";
import { Admission } from "../types/admission";

export const admissionService = {
  open: () => apiFetch<Admission[]>("/directory/admissions/open"),

  school: (slug: string) =>
    apiFetch<Admission[]>(`/directory/schools/${slug}/admissions`),

  details: (slug: string, admissionId: string) =>
    apiFetch<Admission>(`/directory/schools/${slug}/admissions/${admissionId}`),
};
