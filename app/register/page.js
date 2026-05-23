import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { RegisterForm } from "@/components/Forms";

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="shell grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr]">
        <section>
          <span className="badge">Registration</span>
          <h1 className="section-title mt-3">Create your Business Hub account</h1>
          <p className="section-copy mt-4">Email verification and secure session authentication are represented in the API routes and ready for production wiring.</p>
          <p className="mt-5 text-sm text-slate-600">Already registered? <Link className="font-black text-teal-700" href="/login">Login here</Link>.</p>
        </section>
        <RegisterForm />
      </main>
      <Footer />
    </>
  );
}
