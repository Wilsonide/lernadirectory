"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { MobileMenu } from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isFeatured = searchParams.get("featured") === "true";

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    if (href === "/schools") {
      return pathname === "/schools" && !isFeatured;
    }

    if (href === "/schools?featured=true") {
      return pathname === "/schools" && isFeatured;
    }

    return pathname === href;
  };

  const navItems = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Schools",
      href: "/schools",
    },
    {
      label: "Featured",
      href: "/schools?featured=true",
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* =========================================================
              BRAND
          ========================================================= */}
          <Link
            href="/"
            className="group flex min-w-0 items-center"
            aria-label="Lerna School Directory"
          >
            {/* Logo Card */}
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

            {/* Brand Name */}
            <div className="ml-2.5 hidden min-w-0 sm:block sm:ml-3">
              <div className="truncate text-[16px] font-bold leading-tight tracking-tight text-slate-900 lg:text-[18px]">
                Lerna School Directory
              </div>

              <div className="mt-0.5 text-xs font-medium text-slate-500">
                Find the right school
              </div>
            </div>
          </Link>

          {/* =========================================================
              DESKTOP NAVIGATION
          ========================================================= */}
          <nav
            aria-label="Main navigation"
            className="ml-auto hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    relative
                    rounded-lg
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    transition-all
                    duration-200
                    focus:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-blue-500
                    focus-visible:ring-offset-2

                    ${
                      active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }
                  `}
                >
                  {item.label}

                  {/* Active Indicator */}
                  {active && (
                    <span
                      className="
                        absolute
                        bottom-0
                        left-1/2
                        h-0.5
                        w-5
                        -translate-x-1/2
                        rounded-full
                        bg-blue-600
                      "
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* =========================================================
              MOBILE MENU BUTTON
          ========================================================= */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="
              ml-auto
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-lg
              text-slate-700
              transition-colors
              hover:bg-slate-100
              hover:text-slate-900
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-500
              focus-visible:ring-offset-2
              md:hidden
            "
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
