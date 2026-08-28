import Link from "next/link";
import { ArrowRight, Search, ShieldCheck } from "lucide-react";

import { schoolService } from "@/app/services/school.service";

import { Button } from "@/components/ui/button";
import SchoolGrid from "@/components/schools/SchoolGrid";
import FeaturedSchoolCard from "@/components/schools/FeaturedSchoolCard";

export default async function HomePage() {
  const [featured, verified] = await Promise.all([
    schoolService.featured(8),
    schoolService.verified(8),
  ]);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white">
              <ShieldCheck className="h-4 w-4" />
              Trusted school directory
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find the right school for your child
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Discover schools, explore their facilities, programs, galleries
              and admission opportunities all in one place.
            </p>

            <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row">
              <Link href="/schools" className="flex-1">
                <Button
                  size="lg"
                  className="h-12 w-full bg-white text-slate-950 hover:bg-slate-100"
                >
                  <Search className="mr-2 h-5 w-5" />
                  Find a School
                </Button>
              </Link>

              <Link href="/schools">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/20 bg-white/5 px-8 text-white hover:bg-white/10 hover:text-white"
                >
                  Browse Schools
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Featured
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                Featured schools
              </h2>

              <p className="mt-2 text-slate-600">
                Explore schools highlighted in our directory.
              </p>
            </div>

            <Link
              href="/schools"
              className="hidden items-center gap-1 text-sm font-semibold text-blue-600 sm:flex"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((school) => (
              <FeaturedSchoolCard key={school.id} school={school} />
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Verified
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Verified schools
            </h2>

            <p className="mt-2 text-slate-600">
              Schools registered on the School Portal and available in the
              directory.
            </p>
          </div>

          <SchoolGrid schools={verified} />
        </div>
      </section>
    </div>
  );
}
