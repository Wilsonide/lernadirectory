"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import { schoolService, SchoolFilters } from "@/app/services/school.service";
import { School, SchoolListResponse } from "@/app/types/school";

import SchoolGrid from "@/components/schools/SchoolGrid";
import { Pagination } from "@/components/ui/Pagination";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SchoolsPage() {
  const [data, setData] = useState<SchoolListResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [state, setState] = useState("");

  const [page, setPage] = useState(1);

  async function loadSchools() {
    try {
      setLoading(true);

      const filters: SchoolFilters = {
        page,
        page_size: 20,
        search: search || undefined,
        state: state || undefined,
      };

      const response = await schoolService.list(filters);

      setData(response);
    } catch (error) {
      console.error("Failed to load schools:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadSchools());
  }, [page]);

  function handleSearch() {
    setPage(1);
    loadSchools();
  }

  return (
    <div className="bg-slate-50">
      {/* HEADER */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Find a school
          </h1>

          <p className="mt-2 text-slate-600">
            Explore schools registered on our platform.
          </p>

          <div className="mt-8 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by school name..."
                className="h-12 pl-10"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
              />
            </div>

            <Input
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="State"
              className="h-12 md:w-56"
            />

            <Button onClick={handleSearch} className="h-12 px-8">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="py-20 text-center text-slate-500">
            Loading schools...
          </div>
        ) : data && data.items.length > 0 ? (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-slate-600">
                Showing {data.items.length} of {data.total} schools
              </p>
            </div>

            <SchoolGrid schools={data.items} />

            <div className="mt-10">
              <Pagination
                page={data.page}
                totalPages={data.total_pages}
                onPageChange={setPage}
              />
            </div>
          </>
        ) : (
          <div className="py-20 text-center">
            <h2 className="text-xl font-semibold text-slate-900">
              No schools found
            </h2>

            <p className="mt-2 text-slate-500">
              Try another school name or location.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
