import { CheckCircle2, Circle } from "lucide-react";

interface AdmissionTimelineProps {
  applicationDeadline?: string | null;
}

export default function AdmissionTimeline({
  applicationDeadline,
}: AdmissionTimelineProps) {
  return (
    <div className="space-y-6">
      <div className="relative flex gap-4">
        <div className="flex flex-col items-center">
          <CheckCircle2 className="h-6 w-6 text-green-600" />
          <div className="h-full w-px bg-slate-200" />
        </div>

        <div className="pb-4">
          <p className="font-medium text-slate-900">Applications Open</p>

          <p className="mt-1 text-sm text-slate-500">
            Applications are currently being accepted.
          </p>
        </div>
      </div>

      {applicationDeadline && (
        <div className="flex gap-4">
          <Circle className="mt-0.5 h-6 w-6 text-slate-400" />

          <div>
            <p className="font-medium text-slate-900">Application Deadline</p>

            <p className="mt-1 text-sm text-slate-500">
              {new Date(applicationDeadline).toLocaleDateString("en-NG", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
