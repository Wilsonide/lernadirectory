import { programService } from "@/app/services/program.service";
import { schoolService } from "@/app/services/school.service";

import ProgramList from "@/components/schools/ProgramList";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProgramsPage({ params }: PageProps) {
  const { slug } = await params;

  const [school, programs] = await Promise.all([
    schoolService.getBySlug(slug),
    programService.list(slug),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-medium text-blue-600">{school.name}</p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Programs & Classes
        </h1>

        <p className="mt-2 text-slate-600">
          Explore programs and classes offered by this school.
        </p>
      </div>

      <ProgramList programs={programs} />
    </div>
  );
}
