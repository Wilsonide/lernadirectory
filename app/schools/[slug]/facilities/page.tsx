import { facilityService } from "@/app/services/facility.service";
import { schoolService } from "@/app/services/school.service";

import FacilityList from "@/components/schools/FacilityList";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function FacilitiesPage({ params }: PageProps) {
  const { slug } = await params;

  const [school, facilities] = await Promise.all([
    schoolService.getBySlug(slug),
    facilityService.list(slug),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-medium text-blue-600">{school.name}</p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          School Facilities
        </h1>

        <p className="mt-2 text-slate-600">
          Explore the facilities available at {school.name}.
        </p>
      </div>

      <FacilityList facilities={facilities} />
    </div>
  );
}
