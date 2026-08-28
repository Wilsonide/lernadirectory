import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t bg-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="text-lg font-bold">Lerna School Directory</h3>

          <p className="mt-3 text-sm text-slate-400">
            Discover verified schools, explore facilities, programs and
            admissions across Nigeria.
          </p>
        </div>

        <div>
          <h4 className="font-semibold">Directory</h4>

          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-400">
            <Link href="/schools" className="hover:text-white">
              Browse Schools
            </Link>

            <Link href="/featured" className="hover:text-white">
              Featured Schools
            </Link>

            <Link href="/states" className="hover:text-white">
              Browse by State
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-semibold">Company</h4>

          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-400">
            <Link href="/about" className="hover:text-white">
              About
            </Link>

            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-semibold">Powered by</h4>

          <p className="mt-3 text-sm text-slate-400">Lerna Portal Platform</p>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} School Directory. All rights reserved.
      </div>
    </footer>
  );
}
