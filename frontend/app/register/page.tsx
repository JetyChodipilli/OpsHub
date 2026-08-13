"use client";
import { useState } from "react";

const roles = ["EMPLOYEE","TEAM_LEAD","HR","MANAGER"] as const;

export default function Register() {
  const [role, setRole] = useState<(typeof roles)[number]>("EMPLOYEE");
  const [sent, setSent] = useState(false);

  if (sent) return <main className="grid min-h-screen place-items-center bg-[#07090d] p-6 text-slate-100"><div className="glass max-w-lg p-8"><div className="text-2xl font-semibold">Request submitted</div><p className="mt-3 text-slate-400">Your request is waiting for the authorized approver and department assignment. You cannot sign in until the account is approved and activated.</p><a href="/" className="mt-6 inline-block rounded-xl bg-white px-4 py-3 font-medium text-slate-950">Return home</a></div></main>;

  return <main className="min-h-screen bg-[#07090d] px-6 py-10 text-slate-100">
    <div className="mx-auto max-w-2xl">
      <a href="/" className="text-sm text-slate-400">← Brainserve OpsHub</a>
      <form onSubmit={e => {e.preventDefault(); setSent(true)}} className="glass mt-6 p-7">
        <h1 className="text-3xl font-semibold tracking-tight">Create your OpsHub account</h1>
        <p className="mt-2 text-sm text-slate-400">Choose the role you are requesting. The appropriate organizational authority must assign a department and approve activation.</p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Full name<input required className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3"/></label>
          <label className="text-sm">Work email<input required type="email" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3"/></label>
        </div>
        <label className="mt-4 block text-sm">Requested role<select value={role} onChange={e => setRole(e.target.value as typeof role)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3">{roles.map(r => <option key={r}>{r}</option>)}</select></label>
        <label className="mt-4 block text-sm">Department preference (optional)<input className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3" placeholder="Approver assigns the authoritative department"/></label>
        <button className="mt-7 w-full rounded-xl bg-white px-4 py-3 font-medium text-slate-950">Submit account request</button>
      </form>
    </div>
  </main>;
}
