import { schoolService } from "@/app/services/school.service";
import { admissionService } from "@/app/services/admission.service";

import AdmissionCard from "@/components/schools/AdmissionCard";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function AdmissionsPage({ params }: PageProps) {
  const { slug } = await params;

  const [school, admissions] = await Promise.all([
    schoolService.getBySlug(slug),
    admissionService.school(slug),
  ]);

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-semibold text-blue-600">{school.name}</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">Admissions</h1>

          <p className="mt-2 text-slate-600">
            Explore current admission opportunities at {school.name}.
          </p>
        </div>

        {admissions.length === 0 ? (
          <div className="rounded-2xl border bg-white p-12 text-center">
            <h2 className="text-xl font-semibold text-slate-900">
              No open admissions
            </h2>

            <p className="mt-2 text-slate-500">
              This school currently has no open admission campaigns.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {admissions.map((admission) => (
              <AdmissionCard
                key={admission.id}
                admission={admission}
                schoolSlug={slug}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
