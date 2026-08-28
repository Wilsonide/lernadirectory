"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Breadcrumb() {
  const pathname = usePathname();

  const parts = pathname.split("/").filter(Boolean);

  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
      <Link href="/" className="hover:text-blue-600">
        Home
      </Link>

      {parts.map((part, index) => {
        const href = "/" + parts.slice(0, index + 1).join("/");

        const isLast = index === parts.length - 1;

        return (
          <div key={href} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4" />

            {isLast ? (
              <span className="font-medium capitalize text-slate-900">
                {decodeURIComponent(part).replaceAll("-", " ")}
              </span>
            ) : (
              <Link href={href} className="capitalize hover:text-blue-600">
                {decodeURIComponent(part).replaceAll("-", " ")}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
