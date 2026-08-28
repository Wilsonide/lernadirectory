import { CheckCircle2, Building2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Facility } from "@/app/types/facility";

interface FacilityListProps {
  facilities: Facility[];
}

export default function FacilityList({ facilities }: FacilityListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>School Facilities</CardTitle>
      </CardHeader>

      <CardContent>
        {!facilities.length ? (
          <div className="py-6 text-center text-sm text-slate-500">
            No facilities have been listed yet.
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {facilities.map((facility) => (
              <div
                key={facility.id}
                className="flex items-center gap-3 rounded-lg border bg-slate-50 p-4"
              >
                <div className="rounded-lg bg-white p-2 shadow-sm">
                  <Building2 className="h-5 w-5 text-slate-600" />
                </div>

                <div className="flex-1">
                  <p className="font-medium text-slate-900">{facility.name}</p>

                  {facility.description && (
                    <p className="mt-1 text-sm text-slate-500">
                      {facility.description}
                    </p>
                  )}
                </div>

                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
