"use client";

import Image from "next/image";
import { Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { School } from "@/app/types/school";
import Link from "next/link";

interface SchoolHeroProps {
  school: School;
}

export default function SchoolHero({ school }: SchoolHeroProps) {
  return (
    <section className="relative overflow-hidden border-b bg-slate-950 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white shadow-xl">
            {school.logo_url ? (
              <Image
                src={school.logo_url}
                alt={school.name}
                fill
                className="object-cover"
                sizes="128px"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-3xl font-bold text-slate-800">
                {school.name.charAt(0)}
              </div>
            )}
          </div>

          <div className="flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {school.is_verified && (
                <Badge className="gap-1 bg-blue-600 text-white hover:bg-blue-600">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified School
                </Badge>
              )}

              {school.is_featured && (
                <Badge className="bg-white text-slate-900 hover:bg-white">
                  Featured
                </Badge>
              )}
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {school.name}
            </h1>

            {(school.city || school.state) && (
              <div className="mt-3 flex items-center gap-2 text-slate-300">
                <MapPin className="h-4 w-4" />
                {[school.city, school.state].filter(Boolean).join(", ")}
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              {school.phone && (
                <Button variant="secondary">
                  <a href={`tel:${school.phone}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call School
                  </a>
                </Button>
              )}

              {school.email && (
                <Button
                  variant="outline"
                  className="border-white/20 bg-white/10 text-white hover:bg-white hover:text-slate-900"
                >
                  <Link href={`mailto:${school.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Email
                  </Link>
                </Button>
              )}

              {school.website && (
                <Button
                  variant="outline"
                  className="border-white/20 bg-white/10 text-white hover:bg-white hover:text-slate-900"
                >
                  <Link
                    href={school.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe className="mr-2 h-4 w-4" />
                    Website
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
