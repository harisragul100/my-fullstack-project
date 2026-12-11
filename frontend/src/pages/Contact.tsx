import { Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "../data/site";

type FormSubmitResponse = {
  success?: boolean | string;
  message?: string;
};

export default function Contact() {
  const [notice, setNotice] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setNotice("Please complete each field before sending.");
      return;
    }

    setIsSending(true);
    setNotice("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.contact.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Project enquiry from ${name}`,
        }),
      });

      const result = (await response.json().catch(() => null)) as FormSubmitResponse | null;
      if (!response.ok || String(result?.success).toLowerCase() !== "true") {
        setNotice(result?.message || "FormSubmit couldn’t accept this message. Please check the recipient’s verification email or email us directly.");
        return;
      }

      formElement.reset();
      setNotice("Thanks! Your message has been sent.");
    } catch {
      setNotice("We couldn’t reach the email service. Please try again or email us directly.");
    } finally {
      setIsSending(false);
    }
  }

  const phoneLink = siteConfig.contact.phone.replace(/[^+\d]/g, "");

  return <div className="bg-white">
    <section className="bg-slate-50/70 px-6 py-16 sm:px-10 lg:py-20"><div className="mx-auto max-w-7xl"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Contact</p><h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Let’s talk about what you’re building</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">Tell us where you are in the process. We’ll get back to you to discuss a useful next step.</p></div></section>
    <section className="px-6 py-14 sm:px-10 lg:py-20"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5"><div className="space-y-6 lg:col-span-2"><a href={`mailto:${siteConfig.contact.email}`} className="flex items-start gap-4"><Mail className="mt-1 h-5 w-5 text-emerald-700" /><span><span className="block font-semibold text-slate-900">Email</span><span className="mt-1 block text-sm text-slate-500">{siteConfig.contact.email}</span></span></a><a href={`tel:${phoneLink}`} className="flex items-start gap-4"><Phone className="mt-1 h-5 w-5 text-emerald-700" /><span><span className="block font-semibold text-slate-900">Phone</span><span className="mt-1 block text-sm text-slate-500">{siteConfig.contact.phone}</span></span></a><div className="flex items-start gap-4"><MapPin className="mt-1 h-5 w-5 text-emerald-700" /><span><span className="block font-semibold text-slate-900">Location</span><span className="mt-1 block text-sm text-slate-500">{siteConfig.contact.location}</span></span></div></div>
    <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-3"><div className="grid gap-5 sm:grid-cols-2"><label className="block text-sm font-medium text-slate-700">Name<input required name="name" autoComplete="name" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label><label className="block text-sm font-medium text-slate-700">Email<input required type="email" name="email" autoComplete="email" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label></div><label className="block text-sm font-medium text-slate-700">How can we help?<textarea required name="message" rows={6} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label><button disabled={isSending} type="submit" className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60">{isSending ? "Sending…" : "Send"}</button><p role="status" aria-live="polite" className="text-sm text-slate-600">{notice}</p><p className="text-xs text-slate-500">FormSubmit processes your contact details and message to deliver your email.</p></form></div></section>
  </div>;
}
