import { apiFetch } from "./api";
import {
  AdmissionEnquiryCreate,
  AdmissionEnquiryResponse,
} from "../types/enquiry";

export const enquiryService = {
  submit: (slug: string, admissionId: string, data: AdmissionEnquiryCreate) =>
    apiFetch<AdmissionEnquiryResponse>(
      `/directory/schools/${slug}/admissions/${admissionId}/enquiries`,
      {
        method: "POST",
        body: JSON.stringify(data),
      },
    ),
};
