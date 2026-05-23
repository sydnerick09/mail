import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { dashboard } from "@/lib/data";

export default function DashboardPage() {
  return (
    <>
      <Header />
      <main className="shell py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="badge">User Dashboard</span>
            <h1 className="section-title mt-3">Application and task overview</h1>
          </div>
          <span className="badge"><span className="status-dot mr-2" /> {dashboard.profile.status}</span>
        </div>

        <section className="mt-8 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="surface p-5">
            <h2 className="font-black">Profile overview</h2>
            <div className="mt-4 grid gap-3 text-sm">
              {Object.entries(dashboard.profile).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                  <span className="capitalize text-slate-500">{key}</span>
                  <strong className="text-right">{value}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="surface p-5">
            <h2 className="font-black">Earnings summary</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              {Object.entries(dashboard.earnings).map(([key, value]) => (
                <div key={key} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <span className="text-xs font-black uppercase text-slate-500">{key}</span>
                  <strong className="mt-2 block text-2xl">{value}</strong>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-4 grid gap-4 lg:grid-cols-3">
          <article className="surface p-5">
            <h2 className="font-black">Payment status</h2>
            <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-4 font-bold text-amber-900">Payment Pending</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">Verification updates are reflected automatically after admin or webhook confirmation.</p>
          </article>
          <article className="surface p-5">
            <h2 className="font-black">Notifications</h2>
            <div className="mt-3 grid gap-3">
              {dashboard.notifications.map((item) => (
                <p key={item} className="rounded-lg border border-slate-200 p-3 text-sm text-slate-700">{item}</p>
              ))}
            </div>
          </article>
          <article className="surface p-5">
            <h2 className="font-black">Support messages</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Open ticket: onboarding question. Last admin reply: please upload a readable receipt image.</p>
          </article>
        </section>

        <section className="mt-4 surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-black">Assigned tasks</h2>
            <span className="badge">Completion tracker</span>
          </div>
          <div className="mt-4 grid gap-3">
            {dashboard.tasks.map((task) => (
              <article key={task.title} className="grid gap-4 rounded-lg border border-slate-200 p-4 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <h3 className="font-black">{task.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">Deadline: {task.deadline}. Upload screenshots/files after submitting your response.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="badge">{task.status}</span>
                  <span className="badge">{task.rating}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
