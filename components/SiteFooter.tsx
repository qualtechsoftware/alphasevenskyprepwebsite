import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:flex-row sm:items-start sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-xs">
          <Image
            src="/logo.png"
            alt="Alpha Seven Aviation Skyprep"
            width={320}
            height={213}
            className="h-20 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Prepare · Learn · Fly high. Professional pilot training with a
            disciplined syllabus and modern training infrastructure.
          </p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-8 sm:max-w-md sm:grid-cols-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-navy">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <Link href="#programs" className="hover:text-teal-brand">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="#simulator" className="hover:text-teal-brand">
                  Simulator
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-teal-brand">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-navy">Institute</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <Link href="#about" className="hover:text-teal-brand">
                  About
                </Link>
              </li>
              <li>
                <Link href="#admissions" className="hover:text-teal-brand">
                  Admissions
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs font-bold uppercase tracking-wider text-navy">Legal</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <Link href="#" className="hover:text-teal-brand">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-brand">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} Alpha Seven Aviation Skyprep. All rights reserved.
      </div>
    </footer>
  );
}
