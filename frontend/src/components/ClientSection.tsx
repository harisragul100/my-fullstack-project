import { clients } from "../data/clients";

export default function ClientSection() {
  return <section className="py-14" aria-labelledby="clients-heading"><div className="mx-auto max-w-7xl px-6 sm:px-10"><h2 id="clients-heading" className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Teams we have worked with</h2><div className="mt-6 grid gap-4 sm:grid-cols-3">{clients.map((client) => <article key={client.name} className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-semibold text-slate-900">{client.name}</h3><p className="mt-1 text-sm text-slate-500">{client.industry} · {client.service}</p></article>)}</div></div></section>;
}
