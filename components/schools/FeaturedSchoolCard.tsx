"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, ShieldCheck, Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { School } from "@/app/types/school";

interface FeaturedSchoolCardProps {
  school: School;
}

export default function FeaturedSchoolCard({
  school,
}: FeaturedSchoolCardProps) {
  return (
    <Card className="group overflow-hidden border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden bg-slate-100">
        {school.logo_url ? (
          <Image
            src={school.logo_url}
            alt={school.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100">
            <Star className="h-16 w-16 text-blue-300" />
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16">
          <Badge className="mb-2 bg-white text-slate-900 hover:bg-white">
            <Star className="mr-1 h-3.5 w-3.5 fill-current" />
            Featured School
          </Badge>

          <h3 className="text-xl font-bold text-white">{school.name}</h3>
        </div>
      </div>

      <CardContent className="p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          {(school.city || school.state) && (
            <div className="flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin className="h-4 w-4" />
              {[school.city, school.state].filter(Boolean).join(", ")}
            </div>
          )}

          {school.is_verified && (
            <Badge variant="secondary" className="gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
              Verified
            </Badge>
          )}
        </div>

        {school.description && (
          <p className="mb-5 line-clamp-2 text-sm leading-6 text-slate-600">
            {school.description}
          </p>
        )}

        <Button className="w-full">
          <Link href={`/schools/${school.slug}`}>
            Explore School
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
