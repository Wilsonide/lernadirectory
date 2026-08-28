"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, GraduationCap } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Admission } from "@/app/types/admission";

interface AdmissionCardProps {
  admission: Admission;
  schoolSlug: string;
}

export default function AdmissionCard({
  admission,
  schoolSlug,
}: AdmissionCardProps) {
  return (
    <Card className="border-slate-200">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg">{admission.title}</CardTitle>

            {admission.session_name && (
              <p className="mt-1 text-sm text-slate-500">
                {admission.session_name}
              </p>
            )}
          </div>

          <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
            Admission Open
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {admission.category && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <GraduationCap className="h-4 w-4" />
              {admission.category}
            </div>
          )}

          {admission.application_deadline && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <CalendarDays className="h-4 w-4" />
              Deadline: {admission.application_deadline}
            </div>
          )}

          {admission.description && (
            <p className="line-clamp-3 text-sm leading-6 text-slate-600">
              {admission.description}
            </p>
          )}

          <Button className="mt-3 w-full">
            <Link href={`/schools/${schoolSlug}/admissions/${admission.id}`}>
              View Admission
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
