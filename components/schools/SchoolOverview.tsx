import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { School } from "@/app/types/school";

interface SchoolOverviewProps {
  school: School;
}

export default function SchoolOverview({ school }: SchoolOverviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>About {school.name}</CardTitle>
      </CardHeader>

      <CardContent>
        {school.description ? (
          <p className="whitespace-pre-line leading-7 text-slate-600">
            {school.description}
          </p>
        ) : (
          <p className="text-slate-500">
            No description has been provided for this school yet.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
