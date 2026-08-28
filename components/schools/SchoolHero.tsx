"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { School } from "@/app/types/school";

interface SchoolHeroProps {
  school: School;
}

export default function SchoolHero({ school }: SchoolHeroProps) {
  const [copied, setCopied] = useState(false);

  const location = [school.city, school.state].filter(Boolean).join(", ");

  const copyPhoneNumber = async () => {
    if (!school.phone) return;

    try {
      await navigator.clipboard.writeText(school.phone);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in some browsers.
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950 text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-7 md:flex-row md:items-center">
          {/* School Logo */}
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl sm:h-32 sm:w-32">
            {school.logo_url ? (
              <Image
                src={school.logo_url}
                alt={`${school.name} logo`}
                fill
                priority
                className="object-cover"
                sizes="128px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-100 text-4xl font-bold text-slate-700">
                {school.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* School Information */}
          <div className="min-w-0 flex-1">
            {/* Badges */}
            {(school.is_verified || school.is_featured) && (
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {school.is_verified && (
                  <Badge className="gap-1.5 border-0 bg-blue-600 px-2.5 py-1 text-white hover:bg-blue-600">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified School
                  </Badge>
                )}

                {school.is_featured && (
                  <Badge className="border-0 bg-white px-2.5 py-1 text-slate-900 hover:bg-white">
                    Featured
                  </Badge>
                )}
              </div>
            )}

            {/* School Name */}
            <h1 className="max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]">
              {school.name}
            </h1>

            {/* Location */}
            {location && (
              <div className="mt-3 flex items-center gap-2 text-sm text-slate-300 sm:text-base">
                <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
                <span>{location}</span>
              </div>
            )}

            {/* Contact Information */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {/* Phone Number */}
              {school.phone && (
                <button
                  type="button"
                  onClick={copyPhoneNumber}
                  className="group inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/10 px-3.5 py-2.5 text-left transition hover:border-white/20 hover:bg-white/15"
                  aria-label="Copy school phone number"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600/20 text-blue-300">
                    {copied ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      {copied ? "Copied" : "Phone"}
                    </span>

                    <span className="font-medium text-white">
                      {school.phone}
                    </span>
                  </div>
                </button>
              )}

              {/* Email */}
              {school.email && (
                <Link
                  href={`mailto:${school.email}`}
                  className="inline-flex h-10 items-center justify-center rounded-md border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white hover:text-slate-900"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Email School
                </Link>
              )}

              {/* Website */}
              {school.website && (
                <Link
                  href={school.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white hover:text-slate-900"
                >
                  <Globe className="mr-2 h-4 w-4" />
                  Website
                  <ExternalLink className="ml-2 h-3.5 w-3.5 opacity-60" />
                </Link>
              )}
            </div>

            {/* Copy hint */}
            {school.phone && (
              <p className="mt-2 text-xs text-slate-500">
                Click the phone number to copy it.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
