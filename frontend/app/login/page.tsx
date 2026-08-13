export default function Login() {
  return <main className="grid min-h-screen place-items-center bg-[#07090d] px-6 text-slate-100">
    <form className="glass w-full max-w-md p-7">
      <div className="text-2xl font-semibold">Sign in</div>
      <p className="mt-2 text-sm text-slate-400">Use your activated OpsHub account.</p>
      <label className="mt-6 block text-sm">Email<input required type="email" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3"/></label>
      <label className="mt-4 block text-sm">Password<input required type="password" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3"/></label>
      <button className="mt-6 w-full rounded-xl bg-white px-4 py-3 font-medium text-slate-950">Sign in</button>
      <a href="/register" className="mt-4 block text-center text-sm text-slate-400 hover:text-white">Create an account</a>
    </form>
  </main>;
}
