import {
  Building2,
  BookOpen,
  GraduationCap,
  Image as ImageIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

interface SchoolStatsProps {
  facilities?: number;
  programs?: number;
  galleryImages?: number;
  admissions?: number;
}

export default function SchoolStats({
  facilities = 0,
  programs = 0,
  galleryImages = 0,
  admissions = 0,
}: SchoolStatsProps) {
  const stats = [
    {
      label: "Facilities",
      value: facilities,
      icon: Building2,
    },
    {
      label: "Programs",
      value: programs,
      icon: BookOpen,
    },
    {
      label: "Gallery",
      value: galleryImages,
      icon: ImageIcon,
    },
    {
      label: "Admissions",
      value: admissions,
      icon: GraduationCap,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-slate-100 p-2.5">
                  <Icon className="h-5 w-5 text-slate-600" />
                </div>

                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </p>

                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
