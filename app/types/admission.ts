export interface Admission {
  id: string;
  session_name: string;
  title: string;
  category: string;

  description?: string | null;
  requirements?: string | null;

  application_fee?: string | null;

  application_deadline?: string | null;

  brochure_url?: string | null;
  application_url?: string | null;

  is_open: boolean;
}
