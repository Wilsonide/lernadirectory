import { BookOpen, CheckCircle2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Program } from "@/app/types/program";

interface ProgramListProps {
  programs: Program[];
}

export default function ProgramList({ programs }: ProgramListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Programs & Classes</CardTitle>
      </CardHeader>

      <CardContent>
        {!programs.length ? (
          <div className="py-6 text-center text-sm text-slate-500">
            No programs have been listed yet.
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {programs.map((program) => (
              <div
                key={program.id}
                className="flex items-center gap-3 rounded-lg border p-4"
              >
                <div className="rounded-lg bg-slate-100 p-2">
                  <BookOpen className="h-5 w-5 text-slate-600" />
                </div>

                <div className="flex-1">
                  <p className="font-medium text-slate-900">{program.name}</p>

                  {program.description && (
                    <p className="mt-1 text-sm text-slate-500">
                      {program.description}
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
