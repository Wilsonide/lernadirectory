import SchoolCard from "./SchoolCard";
import { EmptyState } from "@/components/ui/EmptyState";

import { School } from "@/app/types/school";

interface SchoolGridProps {
  schools: School[];
}

export default function SchoolGrid({ schools }: SchoolGridProps) {
  if (!schools.length) {
    return (
      <EmptyState
        title="No schools found"
        description="Try changing your search or filters."
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {schools.map((school) => (
        <SchoolCard key={school.id} school={school} />
      ))}
    </div>
  );
}
