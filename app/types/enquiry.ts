export interface AdmissionEnquiryCreate {
  parent_name: string;
  email?: string;
  phone: string;
  student_name?: string;
  student_class?: string;
  message?: string;
}

export interface AdmissionEnquiryResponse {
  id: string;
  school_id: string;
  admission_id: string;

  parent_name: string;
  email?: string;
  phone: string;

  student_name?: string;
  student_class?: string;
  message?: string;

  status: string;
  created_at: string;
}
