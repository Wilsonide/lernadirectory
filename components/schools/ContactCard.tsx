import { Globe, Mail, MapPin, Phone, MessageCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { School } from "@/app/types/school";

interface ContactCardProps {
  school: School;
}

export default function ContactCard({ school }: ContactCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact School</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {school.address && (
          <div className="flex gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-slate-500" />
            <div>
              <p className="text-sm font-medium text-slate-900">Address</p>
              <p className="text-sm leading-6 text-slate-600">
                {school.address}
              </p>
            </div>
          </div>
        )}

        {school.phone && (
          <div className="flex gap-3">
            <Phone className="h-5 w-5 shrink-0 text-slate-500" />

            <a
              href={`tel:${school.phone}`}
              className="text-sm text-slate-700 hover:text-blue-600"
            >
              {school.phone}
            </a>
          </div>
        )}

        {school.email && (
          <div className="flex gap-3">
            <Mail className="h-5 w-5 shrink-0 text-slate-500" />

            <a
              href={`mailto:${school.email}`}
              className="break-all text-sm text-slate-700 hover:text-blue-600"
            >
              {school.email}
            </a>
          </div>
        )}

        {school.whatsapp_number && (
          <Button className="w-full">
            <a
              href={`https://wa.me/${school.whatsapp_number.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp School
            </a>
          </Button>
        )}

        {school.website && (
          <Button variant="outline" className="w-full">
            <a href={school.website} target="_blank" rel="noopener noreferrer">
              <Globe className="mr-2 h-4 w-4" />
              Visit Website
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
