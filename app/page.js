import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { benefits, faqs, howItWorks, testimonials } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="shell grid min-h-[calc(100vh-64px)] items-center gap-10 py-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <span className="badge">Remote email response work</span>
              <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[1.02] tracking-[0] text-slate-950 md:text-7xl">
                Get Paid Replying to Emails From Home
              </h1>
              <p className="section-copy mt-5 max-w-2xl text-lg">
                Business Hub helps applicants create an account, submit their work profile, verify payment where required, and track approval through one dashboard.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/register" className="btn btn-primary focus-ring">Apply Now</Link>
                <Link href="/login" className="btn btn-secondary focus-ring">Login</Link>
              </div>
            </div>
            <div className="surface overflow-hidden">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-black">Task Inbox Preview</span>
                  <span className="badge">Weekly review</span>
                </div>
              </div>
              <div className="grid gap-4 p-5">
                {["Customer reply draft", "Payment question response", "Support note categorization"].map((title, index) => (
                  <div key={title} className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-black">{title}</p>
                        <p className="mt-1 text-sm text-slate-600">Template, accuracy notes, screenshot upload</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-black ${index === 0 ? "bg-teal-100 text-teal-800" : "bg-amber-100 text-amber-800"}`}>
                        {index === 0 ? "Ready" : "Review"}
                      </span>
                    </div>
                  </div>
                ))}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg bg-teal-700 p-4 text-white"><strong className="block text-2xl">$84</strong><span className="text-xs">Pending</span></div>
                  <div className="rounded-lg bg-slate-900 p-4 text-white"><strong className="block text-2xl">12</strong><span className="text-xs">Tasks</span></div>
                  <div className="rounded-lg bg-amber-400 p-4 text-slate-950"><strong className="block text-2xl">94%</strong><span className="text-xs">Accuracy</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="benefits" className="py-16">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="badge">Benefits</span>
                <h2 className="section-title mt-3">Everything applicants expect in one portal</h2>
              </div>
              <p className="section-copy max-w-xl">Remote access, clear payment status, support messages, and task tracking are visible before and after approval.</p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-5">
              {benefits.map(([title, copy]) => (
                <article key={title} className="surface p-5">
                  <h3 className="font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="border-y border-slate-200 bg-white py-16">
          <div className="shell">
            <span className="badge">How It Works</span>
            <h2 className="section-title mt-3">From account to active worker</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-5">
              {howItWorks.map((step, index) => (
                <div key={step} className="rounded-lg border border-slate-200 p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-900 font-black text-white">{index + 1}</span>
                  <p className="mt-4 font-black">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="shell">
            <span className="badge">Testimonials / Payment Proof</span>
            <h2 className="section-title mt-3">Reviews and earning examples</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {testimonials.map((item) => (
                <article key={item.name} className="surface p-5">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <span className="text-xs font-black uppercase text-slate-500">Earnings example</span>
                    <strong className="mt-2 block text-3xl">{item.amount}</strong>
                    <span className="text-sm text-slate-600">{item.period}</span>
                  </div>
                  <p className="mt-4 leading-7 text-slate-700">"{item.quote}"</p>
                  <p className="mt-4 font-black">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.country}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="border-t border-slate-200 bg-white py-16">
          <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="badge">FAQ</span>
              <h2 className="section-title mt-3">Common application questions</h2>
            </div>
            <div className="grid gap-3">
              {faqs.map(([question, answer]) => (
                <details key={question} className="rounded-lg border border-slate-200 bg-white p-5">
                  <summary className="cursor-pointer font-black">{question}</summary>
                  <p className="mt-3 leading-7 text-slate-600">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
