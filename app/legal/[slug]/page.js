import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { legalPages } from "@/lib/data";

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }));
}

export default async function LegalPage({ params }) {
  const { slug } = await params;
  const page = legalPages[slug] || legalPages.terms;

  return (
    <>
      <Header />
      <main className="shell py-12">
        <Link className="text-sm font-black text-teal-700" href="/">Back to home</Link>
        <article className="surface mt-5 max-w-3xl p-6">
          <span className="badge">Legal</span>
          <h1 className="section-title mt-3">{page.title}</h1>
          <div className="mt-6 grid gap-4 text-slate-700">
            {page.body.map((paragraph) => (
              <p key={paragraph} className="leading-7">{paragraph}</p>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
