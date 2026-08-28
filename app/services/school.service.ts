import { School, SchoolListResponse } from "../types/school";
import { apiFetch } from "./api";

export interface SchoolFilters {
  page?: number;
  page_size?: number;
  search?: string;
  state?: string;
  city?: string;
  school_type?: string;
  ownership_type?: string;
  verified?: boolean;
}

export const schoolService = {
  list: (params?: SchoolFilters) =>
    apiFetch<SchoolListResponse>("/directory/schools", {
      params: params ? { ...params } : undefined,
    }),

  featured: (limit = 12) =>
    apiFetch<School[]>(`/directory/schools/featured?limit=${limit}`),

  verified: (limit = 20) =>
    apiFetch<School[]>(`/directory/schools/verified?limit=${limit}`),

  getBySlug: (slug: string) => apiFetch<School>(`/directory/schools/${slug}`),
};
