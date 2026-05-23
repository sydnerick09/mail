import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PaymentPanel } from "@/components/Forms";

export default function PaymentPage() {
  return (
    <>
      <Header />
      <main className="shell grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr]">
        <section>
          <span className="badge">Payment Requirement</span>
          <h1 className="section-title mt-3">Verify application payment</h1>
          <p className="section-copy mt-4">The system automatically skips payment for USA applicants and displays the $20 Paystack or M-Pesa options for non-USA applicants.</p>
          <div className="mt-5 rounded-lg border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600">
            Failed payment retries, duplicate payment protection, webhook verification, and refund tracking are represented in the route stubs for production expansion.
          </div>
        </section>
        <PaymentPanel />
      </main>
      <Footer />
    </>
  );
}
