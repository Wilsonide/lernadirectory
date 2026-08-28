import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Images,
  MapPin,
  School as SchoolIcon,
} from "lucide-react";

import { schoolService } from "@/app/services/school.service";

import SchoolHero from "@/components/schools/SchoolHero";
import SchoolOverview from "@/components/schools/SchoolOverview";
import ContactCard from "@/components/schools/ContactCard";
import SchoolStats from "@/components/schools/SchoolStats";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function SchoolProfilePage({ params }: PageProps) {
  const { slug } = await params;

  const school = await schoolService.getBySlug(slug);

  return (
    <div className="bg-slate-50">
      <SchoolHero school={school} />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* MAIN */}
          <div className="space-y-8 lg:col-span-2">
            <SchoolOverview school={school} />

            {/* DIRECTORY FEATURES */}
            <section className="rounded-2xl border bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                Explore this school
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <FeatureLink
                  href={`/schools/${slug}/facilities`}
                  icon={<Building2 />}
                  title="Facilities"
                  description="Explore the school's facilities and amenities."
                />

                <FeatureLink
                  href={`/schools/${slug}/programs`}
                  icon={<SchoolIcon />}
                  title="Programs"
                  description="View available programs and classes."
                />

                <FeatureLink
                  href={`/schools/${slug}/gallery`}
                  icon={<Images />}
                  title="Gallery"
                  description="View photos from the school."
                />

                <FeatureLink
                  href={`/schools/${slug}/admissions`}
                  icon={<ArrowRight />}
                  title="Admissions"
                  description="Explore current admission opportunities."
                />
              </div>
            </section>
          </div>

          {/* SIDEBAR */}
          <div>
            <div className="sticky top-24 space-y-6">
              <ContactCard school={school} />

              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-blue-600" />

                  <div>
                    <h3 className="font-semibold text-slate-900">Location</h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {school.address || "Address not provided"}
                    </p>

                    {(school.city || school.state) && (
                      <p className="mt-1 text-sm text-slate-500">
                        {[school.city, school.state].filter(Boolean).join(", ")}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureLink({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border p-5 transition hover:border-blue-200 hover:bg-blue-50/50"
    >
      <div className="flex items-start justify-between">
        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">{icon}</div>

        <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
      </div>

      <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>

      <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
    </Link>
  );
}
