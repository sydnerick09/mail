import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ApplicationForm } from "@/components/Forms";

export default function ApplyPage() {
  return (
    <>
      <Header />
      <main className="shell grid gap-8 py-12 lg:grid-cols-[0.7fr_1.3fr]">
        <section>
          <span className="badge">Application Form</span>
          <h1 className="section-title mt-3">Submit applicant details</h1>
          <p className="section-copy mt-4">Share your contact information, work readiness, device access, daily hours, and agreement confirmations.</p>
          <div className="mt-5 grid gap-3 text-sm text-slate-700">
            <p className="rounded-lg border border-slate-200 bg-white p-4">USA applicants move directly to review.</p>
            <p className="rounded-lg border border-slate-200 bg-white p-4">Non-USA applicants continue to payment verification.</p>
          </div>
        </section>
        <ApplicationForm />
      </main>
      <Footer />
    </>
  );
}
