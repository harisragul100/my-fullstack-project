

import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/service";

export default function Services() {
  return <div className="bg-white">
    <section className="bg-slate-50/70 px-6 py-16 sm:px-10 lg:py-20"><div className="mx-auto max-w-7xl"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Our services</p><h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">The right team to move your product forward</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">From the first release to the systems behind it, we help make your digital product useful, dependable, and ready to grow.</p></div></section>
    <section className="px-6 py-14 sm:px-10 lg:py-20"><div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">{services.map((service) => <article key={service.slug} className="flex flex-col rounded-2xl border border-slate-200 p-6"><h2 className="text-xl font-semibold text-slate-900">{service.title}</h2><p className="mt-3 text-sm leading-relaxed text-slate-500">{service.description}</p><ul className="mt-5 space-y-3">{service.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-sm text-slate-600"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{feature}</li>)}</ul><Link to={`/services/${service.slug}`} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-emerald-700 hover:text-emerald-800">View service <ArrowRight className="h-4 w-4" /></Link></article>)}</div></section>
  </div>;
}
