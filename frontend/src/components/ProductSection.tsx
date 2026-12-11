import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../data/product";

export default function ProductSection() {
  return <section className="py-16 lg:py-20" aria-labelledby="products-heading"><div className="mx-auto max-w-7xl px-6 sm:px-10"><div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700">What we offer</p><h2 id="products-heading" className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Practical support at every stage</h2></div><div className="mt-8 grid gap-5 md:grid-cols-3">{products.map((product) => <article key={product.name} className="rounded-2xl border border-slate-200 p-6"><span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">{product.status}</span><h3 className="mt-3 text-lg font-semibold text-slate-900">{product.name}</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">{product.description}</p><Link to={product.href} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800">Learn more <ArrowUpRight className="h-4 w-4" /></Link></article>)}</div></div></section>;
}
