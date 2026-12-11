const questions = [
  { question: "How does a project get started?", answer: "We begin with a conversation about your goals, users, and constraints, then agree on a focused first milestone." },
  { question: "Can you work with an existing product?", answer: "Yes. We can review an existing application, improve a specific workflow, or help plan its next stage." },
  { question: "What happens after launch?", answer: "We can help with monitoring, maintenance, and follow-up improvements based on how people use the product." },
];

export default function FaqSection() {
  return <section className="bg-slate-50/70 py-16 lg:py-20" aria-labelledby="faq-heading"><div className="mx-auto max-w-3xl px-6 sm:px-10"><p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700">FAQ</p><h2 id="faq-heading" className="mt-3 text-3xl font-bold tracking-tight text-slate-900">A few things you might be wondering</h2><div className="mt-8 divide-y divide-slate-200">{questions.map((item) => <details key={item.question} className="group py-5"><summary className="cursor-pointer list-none pr-8 font-semibold text-slate-900 marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600">{item.question}<span aria-hidden="true" className="float-right text-emerald-700 group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">{item.answer}</p></details>)}</div></div></section>;
}
