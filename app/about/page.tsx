"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-slate-100 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Search className="h-4 w-4" />
              About School Directory
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Helping families find the{" "}
              <span className="text-blue-600">right school</span>.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              School Directory makes it easier for parents, students, and
              families to discover schools, compare their options, and make
              confident decisions about education.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Our mission
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Making school discovery simple.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-7 text-slate-600">
            <p>
              Finding a school should not be complicated. Parents often have to
              search through different sources, ask for recommendations, make
              phone calls, and visit multiple schools before finding the right
              option.
            </p>

            <p>
              School Directory brings useful school information together in one
              place, helping families discover schools based on their needs and
              preferences.
            </p>

            <p>
              Our goal is simple: make it easier to find schools, learn about
              them, and take the next step with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="border-y border-slate-100 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              What we provide
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to discover schools
            </h2>

            <p className="mt-4 text-slate-600">
              A straightforward platform designed to make school discovery
              faster and easier.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Search className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Discover schools
              </h3>

              <p className="mt-2 leading-7 text-slate-600">
                Explore schools and quickly find options that match what you are
                looking for.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ShieldCheck className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Find verified schools
              </h3>

              <p className="mt-2 leading-7 text-slate-600">
                Easily identify schools that have been verified on the
                directory.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MapPin className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Explore by location
              </h3>

              <p className="mt-2 leading-7 text-slate-600">
                Find schools in locations that are convenient for you and your
                family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Why School Directory
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Built around better school decisions.
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                We believe families deserve a simple way to discover educational
                opportunities without unnecessary complexity.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Simple and easy-to-use school discovery",
                "Useful information in one convenient place",
                "Verified schools clearly identified",
                "A better way to explore educational options",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
                Start exploring
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to find the right school?
              </h2>

              <p className="mt-3 text-base leading-7 text-slate-400">
                Explore schools, compare your options, and take the next step
                with confidence.
              </p>
            </div>

            <Link
              href="/schools"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
            >
              Browse Schools
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
