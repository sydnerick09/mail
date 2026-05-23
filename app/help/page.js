import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ContactForm } from "@/components/Forms";
import { faqs } from "@/lib/data";

export default function HelpPage() {
  return (
    <>
      <Header />
      <main className="shell grid gap-8 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <section>
          <span className="badge">Help Center</span>
          <h1 className="section-title mt-3">Get support from Business Hub</h1>
          <p className="section-copy mt-4">Send application, payment, dashboard, or task questions to the support desk.</p>
          <div className="mt-8 grid gap-3">
            {faqs.slice(0, 4).map(([question, answer]) => (
              <details key={question} className="rounded-lg border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-black">{question}</summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
