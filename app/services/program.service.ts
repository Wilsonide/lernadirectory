import { apiFetch } from "./api";
import { Program } from "../types/program";

export const programService = {
  list: (slug: string) =>
    apiFetch<Program[]>(`/directory/schools/${slug}/programs`),
};
