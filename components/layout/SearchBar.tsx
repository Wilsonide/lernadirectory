"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch() {
    router.push(`/schools?search=${encodeURIComponent(query)}`);
  }

  return (
    <div className="flex overflow-hidden rounded-2xl border bg-white shadow-sm">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        placeholder="Search schools..."
        className="flex-1 px-5 py-4 outline-none"
      />

      <button
        onClick={handleSearch}
        className="flex items-center gap-2 bg-blue-600 px-6 text-white hover:bg-blue-700"
      >
        <Search className="h-5 w-5" />
        Search
      </button>
    </div>
  );
}
