"use client";

import { FormEvent, useState } from "react";
import { Loader2, Send } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export interface EnquiryFormData {
  parent_name: string;
  email: string;
  phone: string;
  student_name: string;
  student_class?: string;
  message?: string;
}

interface EnquiryFormProps {
  onSubmit: (data: EnquiryFormData) => Promise<void>;
  loading?: boolean;
}

export default function EnquiryForm({
  onSubmit,
  loading = false,
}: EnquiryFormProps) {
  const [form, setForm] = useState<EnquiryFormData>({
    parent_name: "",
    email: "",
    phone: "",
    student_name: "",
    student_class: "",
    message: "",
  });

  const updateField = (field: keyof EnquiryFormData, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await onSubmit(form);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Make an Admission Enquiry</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Parent */}
            <div className="space-y-2">
              <Label htmlFor="parent_name">Parent/Guardian Name</Label>

              <Input
                id="parent_name"
                required
                value={form.parent_name}
                onChange={(event) =>
                  updateField("parent_name", event.target.value)
                }
                placeholder="Enter your full name"
              />
            </div>

            {/* Student */}
            <div className="space-y-2">
              <Label htmlFor="student_name">Student Name</Label>

              <Input
                id="student_name"
                required
                value={form.student_name}
                onChange={(event) =>
                  updateField("student_name", event.target.value)
                }
                placeholder="Enter student's name"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>

              <Input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@example.com"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>

              <Input
                id="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="08012345678"
              />
            </div>

            {/* Class */}
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="student_class">Class Applying For</Label>

              <Input
                id="student_class"
                value={form.student_class}
                onChange={(event) =>
                  updateField("student_class", event.target.value)
                }
                placeholder="e.g. JSS 1"
              />
            </div>

            {/* Message */}
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="message">Message</Label>

              <Textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Write your enquiry..."
              />
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Submit Enquiry
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
