export interface GalleryImage {
  id: string;
  image_url: string;
  caption?: string | null;
  category: string;
  is_cover: boolean;
}
