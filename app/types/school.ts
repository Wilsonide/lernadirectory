export interface School {
  id: string;
  name: string;
  slug: string;
  logo_url?: string | null;
  cover_image_url?: string | null;
  description?: string | null;

  email?: string | null;
  phone?: string | null;
  whatsapp_number?: string | null;

  address?: string | null;
  state?: string | null;
  city?: string | null;

  website?: string | null;

  school_type?: string | null;
  ownership_type?: string | null;

  is_featured: boolean;
  is_verified: boolean;
}

export interface SchoolListResponse {
  items: School[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}
