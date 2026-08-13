import { ArrowRight, BriefcaseBusiness, Clock3, FileLock2, ShieldCheck } from "lucide-react";

const roles = ["Employee", "Team Lead", "HR", "Manager"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#1e293b_0,#090b10_45%,#050608_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-white text-slate-950 shadow-lg shadow-black/20">B</div>
            <div><div className="font-semibold tracking-tight">Brainserve OpsHub</div><div className="text-xs text-slate-400">Workforce · Delivery · Operations</div></div>
          </div>
          <a className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10" href="/login">Sign in</a>
        </header>

        <section className="grid flex-1 items-center gap-12 py-20 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"><ShieldCheck className="size-3.5"/> Secure organizational workspace</div>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">One source of truth for people, work and delivery.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">Attendance, assignments, evidence, reviews and operational delivery—governed by organization and department scope.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/register" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-slate-950 shadow-xl shadow-black/20 hover:bg-slate-200">Create account <ArrowRight className="size-4"/></a>
              <a href="/login" className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-medium hover:bg-white/10">Sign in</a>
            </div>
          </div>

          <div className="glass grid gap-3 p-5">
            <div className="mb-2 text-sm font-medium text-slate-300">Workspace capabilities</div>
            {[
              [Clock3, "Real attendance", "Server-timestamped sessions and corrections"],
              [BriefcaseBusiness, "Governed work", "Assignments, reviews, blockers and dependencies"],
              [FileLock2, "Secure evidence", "Private documents, versions and scoped sharing"],
            ].map(([Icon, title, body]) => {
              const I = Icon as typeof Clock3;
              return <div key={String(title)} className="rounded-xl border border-white/10 bg-white/[.035] p-4"><I className="mb-3 size-5 text-slate-200"/><div className="font-medium">{String(title)}</div><div className="mt-1 text-sm text-slate-400">{String(body)}</div></div>;
            })}
          </div>
        </section>

        <section className="glass p-6">
          <div className="text-sm font-medium">Create an account</div>
          <div className="mt-1 text-sm text-slate-400">Self-registration is available for these roles. Approval and department assignment are required before login.</div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map(role => <a key={role} href={`/register?role=${encodeURIComponent(role.toUpperCase().replace(" ", "_"))}`} className="rounded-xl border border-white/10 bg-white/[.03] p-4 transition hover:-translate-y-0.5 hover:bg-white/[.07]"><div className="font-medium">{role}</div><div className="mt-1 text-xs text-slate-400">Request access →</div></a>)}
          </div>
        </section>
      </div>
    </main>
  );
}
