import { admissionService } from "@/app/services/admission.service";
import AdmissionTimeline from "@/components/schools/AdmissionTimeline";
import { buttonVariants } from "@/components/ui/button";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  FileText,
  GraduationCap,
  Wallet,
} from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    slug: string;
    admissionId: string;
  }>;
}

export default async function AdmissionDetailsPage({ params }: PageProps) {
  const { slug, admissionId } = await params;

  const admission = await admissionService.details(slug, admissionId);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href={`/schools/${slug}/admissions`}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to admissions
          </Link>
        </div>
      </section>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Main card */}
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          {/* Hero */}
          <div className="border-b bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 px-6 py-10 text-white sm:px-10">
            <div className="flex flex-wrap items-center gap-3">
              {admission.is_open && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/15 px-3 py-1 text-sm font-medium text-green-300 ring-1 ring-green-400/20">
                  <CheckCircle2 className="h-4 w-4" />
                  Admission Open
                </span>
              )}

              {admission.session_name && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-200 ring-1 ring-white/10">
                  {admission.session_name}
                </span>
              )}

              {admission.category && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-200 ring-1 ring-white/10">
                  {admission.category}
                </span>
              )}
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              {admission.title}
            </h1>

            {admission.description && (
              <p className="mt-4 max-w-2xl whitespace-pre-line leading-7 text-slate-300">
                {admission.description}
              </p>
            )}
          </div>

          {/* Content */}
          <div className="px-6 py-8 sm:px-10">
            {/* Quick information */}
            <div className="grid gap-4 sm:grid-cols-2">
              {admission.session_name && (
                <div className="flex gap-3 rounded-xl border bg-slate-50 p-4">
                  <CalendarDays className="mt-0.5 h-5 w-5 text-blue-600" />

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Academic Session
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      {admission.session_name}
                    </p>
                  </div>
                </div>
              )}

              {admission.category && (
                <div className="flex gap-3 rounded-xl border bg-slate-50 p-4">
                  <GraduationCap className="mt-0.5 h-5 w-5 text-blue-600" />

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Admission Category
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      {admission.category}
                    </p>
                  </div>
                </div>
              )}

              {admission.application_fee && (
                <div className="flex gap-3 rounded-xl border bg-slate-50 p-4">
                  <Wallet className="mt-0.5 h-5 w-5 text-blue-600" />

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Application Fee
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      {admission.application_fee}
                    </p>
                  </div>
                </div>
              )}

              {admission.application_deadline && (
                <div className="flex gap-3 rounded-xl border bg-slate-50 p-4">
                  <CalendarDays className="mt-0.5 h-5 w-5 text-blue-600" />

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Application Deadline
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      {new Date(
                        admission.application_deadline,
                      ).toLocaleDateString("en-NG", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Timeline */}
            <section className="mt-10">
              <h2 className="text-xl font-bold text-slate-900">
                Admission Timeline
              </h2>

              <div className="mt-6">
                <AdmissionTimeline
                  applicationDeadline={admission.application_deadline}
                />
              </div>
            </section>

            {/* Requirements */}
            {admission.requirements && (
              <section className="mt-10">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />

                  <h2 className="text-xl font-bold text-slate-900">
                    Admission Requirements
                  </h2>
                </div>

                <div className="mt-4 rounded-xl border bg-slate-50 p-5">
                  <p className="whitespace-pre-line leading-7 text-slate-600">
                    {admission.requirements}
                  </p>
                </div>
              </section>
            )}

            {/* Actions */}
            <section className="mt-10 border-t pt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/schools/${slug}/enquire?admission=${admission.id}`}
                  className={buttonVariants({ size: "lg" })}
                >
                  Enquire About Admission
                </Link>

                {admission.application_url && (
                  <a
                    href={admission.application_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      size: "lg",
                      variant: "outline",
                    })}
                  >
                    Apply Now
                  </a>
                )}

                {admission.brochure_url && (
                  <a
                    href={admission.brochure_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      size: "lg",
                      variant: "outline",
                    })}
                  >
                    Download Brochure
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
