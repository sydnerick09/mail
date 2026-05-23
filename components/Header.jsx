import Link from "next/link";
import { company } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="shell flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 font-black tracking-[0]">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-700 text-white">BH</span>
          <span>{company.name}</span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-bold text-slate-600 md:flex">
          <Link href="/#benefits">Benefits</Link>
          <Link href="/#how">How It Works</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/help">Help Center</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="btn btn-secondary focus-ring hidden sm:inline-flex">
            Login
          </Link>
          <Link href="/register" className="btn btn-primary focus-ring">
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  );
}
