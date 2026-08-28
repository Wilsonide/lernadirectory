"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { enquiryService } from "@/app/services/enquiry.service";

import EnquiryForm, { EnquiryFormData } from "@/components/schools/EnquiryForm";

export default function EnquiryPageClient({ slug }: { slug: string }) {
  const searchParams = useSearchParams();

  const admissionId = searchParams.get("admission");

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(data: EnquiryFormData) {
    if (!admissionId) {
      setError("No admission campaign was selected.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await enquiryService.submit(slug, admissionId, data);

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit enquiry.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20">
        <div className="rounded-2xl border bg-white p-10 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Enquiry submitted successfully
          </h1>

          <p className="mt-3 text-slate-600">
            The school has received your admission enquiry. They can now contact
            you using the details you provided.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Admission Enquiry
          </h1>

          <p className="mt-2 text-slate-600">
            Complete the form below to contact the school.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <EnquiryForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
