import { LockKeyhole } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function AdminLogin() {
  const [notice, setNotice] = useState("");
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Sign-in is not connected yet. Configure server-side authentication before enabling admin access.");
  }
  return <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12"><section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><LockKeyhole className="h-6 w-6" /></div><h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">Admin sign in</h1><p className="mt-2 text-sm leading-relaxed text-slate-500">Sign-in is a visual scaffold only. No credentials are sent or stored by this page.</p><form onSubmit={handleSubmit} className="mt-6 space-y-4"><label className="block text-sm font-medium text-slate-700">Email<input required type="email" autoComplete="username" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label><label className="block text-sm font-medium text-slate-700">Password<input required type="password" autoComplete="current-password" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label><button type="submit" className="w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700">Continue</button><p role="status" aria-live="polite" className="text-sm text-amber-800">{notice}</p></form></section></main>;
}
