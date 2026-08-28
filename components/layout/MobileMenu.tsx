"use client";

import Link from "next/link";

import Image from "next/image";
import { X, Home, School, Star, Info, Mail, Search } from "lucide-react";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-xl">
        <div className="flex h-16 items-center justify-between border-b px-5">
          <Link href="/" onClick={onClose} className="flex items-center gap-3">
            <div
              className="
                            flex
                            h-10
                            w-10
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-blue-600
                            p-1.5
                            shadow-sm
                            transition-all
                            duration-200
                            group-hover:bg-blue-700
                            group-hover:shadow-md
                            sm:h-11
                            sm:w-11
                            sm:p-1.5
                          "
            >
              <Image
                src="/logo.png"
                alt="Lerna"
                width={44}
                height={44}
                priority
                className="
                              h-full
                              w-full
                              object-contain
                            "
              />
            </div>

            <span className="font-bold text-slate-900">School Directory</span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1 p-4">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
          >
            <Home className="h-5 w-5" />
            Home
          </Link>

          <Link
            href="/schools"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
          >
            <School className="h-5 w-5" />
            Schools
          </Link>

          <Link
            href="/schools?featured=true"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
          >
            <Star className="h-5 w-5" />
            Featured Schools
          </Link>

          <Link
            href="/about"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
          >
            <Info className="h-5 w-5" />
            About
          </Link>

          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
          >
            <Mail className="h-5 w-5" />
            Contact
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t p-4">
          <Link
            href="/schools"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Search className="h-4 w-4" />
            Search Schools
          </Link>
        </div>
      </div>
    </div>
  );
}
