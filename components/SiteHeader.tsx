import Image from "next/image";
import Link from "next/link";
import { IconChevronDown } from "./icons";

const nav = [
  { label: "Programs", href: "#programs", hasMenu: true },
  { label: "Simulator", href: "#simulator" },
  { label: "Admissions", href: "#admissions" },
  { label: "About", href: "#about" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100/80 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center py-1.5">
          <Image
            src="/logo.png"
            alt="Alpha Seven Aviation Skyprep"
            width={360}
            height={240}
            className="h-16 w-auto sm:h-20"
            priority
          />
        </Link>

        <nav className="hidden flex-1 justify-center md:flex">
          <div className="flex items-center gap-0.5 text-sm font-medium text-navy">
          {nav.map((item) =>
            item.hasMenu ? (
              <details key={item.label} className="group relative">
                <summary className="flex cursor-pointer list-none items-center gap-1 rounded-lg bg-navy px-3.5 py-2 text-sm font-semibold text-white marker:hidden transition-colors hover:bg-royal-light [&::-webkit-details-marker]:hidden">
                  {item.label}
                  <IconChevronDown className="size-4 opacity-90 transition-transform group-open:rotate-180" />
                </summary>
                <div className="absolute left-0 top-full z-20 mt-2 min-w-[12rem] rounded-xl border border-slate-100 bg-white py-2 shadow-lg">
                  <Link
                    href="#programs"
                    className="block px-4 py-2 text-navy hover:bg-slate-50"
                  >
                    CPL pathway
                  </Link>
                  <Link
                    href="#simulator"
                    className="block px-4 py-2 text-navy hover:bg-slate-50"
                  >
                    Simulator hours
                  </Link>
                  <Link
                    href="#ground-school"
                    className="block px-4 py-2 text-navy hover:bg-slate-50"
                  >
                    Ground school
                  </Link>
                </div>
              </details>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-2 text-navy/90 transition hover:bg-slate-50 hover:text-navy"
              >
                {item.label}
              </Link>
            ),
          )}
          </div>
        </nav>

        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-navy marker:hidden [&::-webkit-details-marker]:hidden">
            Menu
            <IconChevronDown className="size-4 opacity-70 transition-transform group-open:rotate-180" />
          </summary>
          <div className="absolute right-0 top-full z-30 mt-2 w-56 rounded-xl border border-slate-100 bg-white py-2 shadow-xl">
            <Link href="#programs" className="block px-4 py-2.5 text-sm text-navy hover:bg-slate-50">
              Programs
            </Link>
            <Link href="#simulator" className="block px-4 py-2.5 text-sm text-navy hover:bg-slate-50">
              Simulator
            </Link>
            <Link href="#admissions" className="block px-4 py-2.5 text-sm text-navy hover:bg-slate-50">
              Admissions
            </Link>
            <Link href="#about" className="block px-4 py-2.5 text-sm text-navy hover:bg-slate-50">
              About
            </Link>
            <Link href="#contact" className="block px-4 py-2.5 text-sm text-navy hover:bg-slate-50">
              Contact
            </Link>
          </div>
        </details>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="#contact"
            className="hidden rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-teal-brand/50 hover:text-teal-brand sm:inline-flex"
          >
            Contact
          </Link>
          <Link
            href="#contact"
            className="group relative inline-flex items-center overflow-hidden rounded-xl bg-gradient-to-r from-teal-brand via-teal-brand to-logo-sky px-4 py-2.5 text-sm font-bold tracking-tight text-navy shadow-md shadow-teal-brand/35 ring-2 ring-teal-brand/20 ring-offset-2 ring-offset-white transition hover:shadow-lg hover:shadow-teal-brand/50 hover:ring-teal-brand/35 hover:brightness-[1.03] active:scale-[0.98] sm:px-5"
          >
            <span className="relative z-10">Enquire now</span>
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition duration-500 ease-out group-hover:translate-x-full motion-reduce:hidden"
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
