const cards = [
  ["Attendance", "08:42", "Active session"],
  ["My work", "7", "2 awaiting review"],
  ["Documents", "24", "3 recent versions"],
  ["Requests", "4", "2 need action"]
];

export default function Dashboard() {
  return <main className="min-h-screen bg-[#07090d] p-6 text-slate-100">
    <div className="mx-auto max-w-7xl">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div><div className="text-sm text-slate-400">Operations workspace</div><h1 className="text-3xl font-semibold tracking-tight">Good morning</h1></div>
        <div className="flex gap-2"><a href="/dashboard/work" className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm">Work Board</a><a href="/dashboard/people" className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-slate-950">People</a></div>
      </header>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards.map(([a,b,c])=><div className="glass p-5" key={a}><div className="text-sm text-slate-400">{a}</div><div className="mt-3 text-3xl font-semibold">{b}</div><div className="mt-1 text-xs text-slate-500">{c}</div></div>)}</section>
      <section className="mt-6 glass p-6"><div className="text-sm font-medium">Activity</div><div className="mt-5 space-y-4">{["Attendance session started","Work item moved to Review","Document version uploaded"].map((x,i)=><div key={x} className="flex gap-3 border-b border-white/5 pb-4"><div className="mt-1 size-2 rounded-full bg-white/70"/><div><div className="text-sm">{x}</div><div className="text-xs text-slate-500">{i+1} hour ago · business activity</div></div></div>)}</div></section>
    </div>
  </main>;
}
