import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { adminStats, applicants, databaseTables } from "@/lib/data";

export default function AdminPage() {
  return (
    <>
      <Header />
      <main className="shell py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="badge">Admin Panel</span>
            <h1 className="section-title mt-3">Manage applicants, payments, and tasks</h1>
          </div>
          <span className="badge">Role restricted</span>
        </div>

        <section className="mt-8 grid gap-4 md:grid-cols-5">
          {adminStats.map(([label, value]) => (
            <article key={label} className="surface p-5">
              <span className="text-xs font-black uppercase text-slate-500">{label}</span>
              <strong className="mt-2 block text-2xl">{value}</strong>
            </article>
          ))}
        </section>

        <section className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="surface overflow-hidden">
            <div className="border-b border-slate-200 p-5">
              <h2 className="font-black">Applicants</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Country</th>
                    <th className="p-4">Application</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applicants.map(([name, country, status, payment]) => (
                    <tr key={name} className="border-t border-slate-100">
                      <td className="p-4 font-bold">{name}</td>
                      <td className="p-4">{country}</td>
                      <td className="p-4">{status}</td>
                      <td className="p-4">{payment}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button className="btn btn-secondary focus-ring min-h-9 px-3 text-xs">Approve</button>
                          <button className="btn btn-secondary focus-ring min-h-9 px-3 text-xs">Reject</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="surface p-5">
            <h2 className="font-black">Admin features</h2>
            <div className="mt-4 grid gap-3 text-sm text-slate-700">
              {["Verify payments", "Assign tasks", "Send announcements", "Manage support tickets", "Export reports", "Review payment fraud signals"].map((item) => (
                <p key={item} className="rounded-lg border border-slate-200 p-3">{item}</p>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-4 surface p-5">
          <h2 className="font-black">Database structure</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {databaseTables.map(([table, columns]) => (
              <div key={table} className="rounded-lg border border-slate-200 p-4">
                <h3 className="font-black">{table}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{columns}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
