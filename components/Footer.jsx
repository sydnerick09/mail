import Link from "next/link";
import { company } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="shell grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3 font-black">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-700 text-white">BH</span>
            <span>{company.name}</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
            Remote application, payment verification, task assignment, and support workflows for email-response work.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0] text-slate-500">Support</h2>
          <div className="mt-3 grid gap-2 text-sm text-slate-700">
            <Link href="/help">Help Center</Link>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <span>{company.phone}</span>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0] text-slate-500">Legal</h2>
          <div className="mt-3 grid gap-2 text-sm text-slate-700">
            <Link href="/legal/terms">Terms & Conditions</Link>
            <Link href="/legal/privacy">Privacy Policy</Link>
            <Link href="/legal/refund">Refund Policy</Link>
            <Link href="/legal/payment">Payment Policy</Link>
            <Link href="/legal/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
