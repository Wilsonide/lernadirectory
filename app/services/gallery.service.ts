import { apiFetch } from "./api";
import { GalleryImage } from "../types/gallery";

export const galleryService = {
  list: (slug: string) =>
    apiFetch<GalleryImage[]>(`/directory/schools/${slug}/gallery`),

  cover: (slug: string) =>
    apiFetch<GalleryImage>(`/directory/schools/${slug}/gallery/cover`),
};
