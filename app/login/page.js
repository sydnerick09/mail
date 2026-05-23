import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LoginForm } from "@/components/Forms";

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="shell grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr]">
        <section>
          <span className="badge">Login</span>
          <h1 className="section-title mt-3">Access your dashboard</h1>
          <p className="section-copy mt-4">Use your email and password to view application status, payment verification, tasks, messages, and earnings.</p>
          <p className="mt-5 text-sm text-slate-600">New applicant? <Link className="font-black text-teal-700" href="/register">Create an account</Link>.</p>
        </section>
        <LoginForm />
      </main>
      <Footer />
    </>
  );
}
