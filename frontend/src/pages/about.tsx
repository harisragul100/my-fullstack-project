import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { aboutContent } from "../data/about";
import { clients } from "../data/clients";

export default function About() {
  return <div className="bg-white">
    <section className="bg-slate-50/70 px-6 py-16 sm:px-10 lg:py-24"><div className="mx-auto max-w-7xl"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">{aboutContent.eyebrow}</p><h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{aboutContent.title}</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">{aboutContent.description}</p></div></section>
    <section className="px-6 py-16 sm:px-10 lg:py-20"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16"><div><h2 className="text-2xl font-bold tracking-tight text-slate-900">Why we do this work</h2><p className="mt-4 leading-relaxed text-slate-600">{aboutContent.mission}</p><p className="mt-4 leading-relaxed text-slate-600">We are a small, hands-on team working across web, mobile, and cloud engineering. We keep the process practical, share progress often, and tailor each engagement to the people who will use and maintain the product.</p><Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800">Talk with our team <ArrowRight className="h-4 w-4" /></Link></div><div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">{aboutContent.values.map((value) => <article key={value.title} className="rounded-2xl border border-slate-200 p-5"><h3 className="font-semibold text-slate-900">{value.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">{value.description}</p></article>)}</div></div></section>
    <section className="border-y border-slate-100 bg-slate-50/60 px-6 py-12 sm:px-10"><div className="mx-auto max-w-7xl"><h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Teams we have worked with</h2><div className="mt-6 grid gap-4 sm:grid-cols-3">{clients.map((client) => <div key={client.name} className="rounded-xl bg-white p-5"><p className="font-semibold text-slate-900">{client.name}</p><p className="mt-1 text-sm text-slate-500">{client.industry} · {client.service}</p></div>)}</div></div></section>
  </div>;
}
