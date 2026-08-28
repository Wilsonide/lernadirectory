"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  School as SchoolIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { School } from "@/app/types/school";

interface SchoolCardProps {
  school: School;
}

export default function SchoolCard({ school }: SchoolCardProps) {
  const router = useRouter();
  const imageUrl = school.logo_url;

  return (
    <Card className="group overflow-hidden border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={school.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <SchoolIcon className="h-16 w-16 text-slate-400" />
          </div>
        )}

        {school.is_verified && (
          <Badge className="absolute left-3 top-3 gap-1 bg-white text-slate-900 shadow-sm hover:bg-white">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
            Verified
          </Badge>
        )}

        {school.is_featured && (
          <Badge className="absolute right-3 top-3 bg-slate-900 text-white hover:bg-slate-900">
            Featured
          </Badge>
        )}
      </div>

      <CardContent className="p-5">
        <div className="mb-3">
          <h3 className="line-clamp-1 text-lg font-semibold text-slate-900">
            {school.name}
          </h3>

          {(school.city || school.state) && (
            <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="line-clamp-1">
                {[school.city, school.state].filter(Boolean).join(", ")}
              </span>
            </div>
          )}
        </div>

        {school.description && (
          <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-600">
            {school.description}
          </p>
        )}

        <Button
          className="w-full"
          onClick={() => {
            router.push(`/schools/${school.slug}`);
          }}
        >
          View School
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
