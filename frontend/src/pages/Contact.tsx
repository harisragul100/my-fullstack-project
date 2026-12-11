import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "../data/site";

type RecaptchaApi = {
  render?: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => number;
  reset?: (widgetId?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: RecaptchaApi;
  }
}

export default function Contact() {
  const [notice, setNotice] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaContainerRef = useRef<HTMLDivElement>(null);
  const captchaWidgetIdRef = useRef<number | null>(null);

  useEffect(() => {
    const container = captchaContainerRef.current;
    if (!container) return;

    let isMounted = true;
    let script: HTMLScriptElement | null = null;
    let readinessAttempts = 0;

    const renderCaptcha = () => {
      const recaptcha = window.grecaptcha;
      if (!isMounted || captchaWidgetIdRef.current !== null) return;

      if (!recaptcha || typeof recaptcha.render !== "function") {
        if (readinessAttempts < 50) {
          readinessAttempts += 1;
          window.setTimeout(renderCaptcha, 100);
        } else {
          setNotice("The CAPTCHA could not load. Please refresh the page and try again.");
        }
        return;
      }

      captchaWidgetIdRef.current = recaptcha.render(container, {
        sitekey: siteConfig.contact.emailDelivery.captchaSiteKey,
        callback: (token) => {
          setCaptchaToken(token);
          setNotice("");
        },
        "expired-callback": () => {
          setCaptchaToken("");
          setNotice("The CAPTCHA expired. Please complete it again.");
        },
        "error-callback": () => {
          setCaptchaToken("");
          setNotice("The CAPTCHA could not load. Please refresh the page and try again.");
        },
      });
    };

    const handleLoad = () => {
      if (script) script.dataset.loaded = "true";
      renderCaptcha();
    };
    const handleError = () => {
      if (isMounted) {
        setNotice("The CAPTCHA could not load. Please refresh the page and try again.");
      }
    };

    if (window.grecaptcha && typeof window.grecaptcha.render === "function") {
      renderCaptcha();
    } else {
      script = document.querySelector<HTMLScriptElement>("#google-recaptcha-api");
      if (!script) {
        script = document.createElement("script");
        script.id = "google-recaptcha-api";
        script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
        script.async = true;
        script.defer = true;
      }

      script.addEventListener("load", handleLoad);
      script.addEventListener("error", handleError);
      if (!script.parentNode) document.head.appendChild(script);
      else if (script.dataset.loaded === "true") renderCaptcha();
    }

    return () => {
      isMounted = false;
      script?.removeEventListener("load", handleLoad);
      script?.removeEventListener("error", handleError);
      if (captchaWidgetIdRef.current !== null) {
        window.grecaptcha?.reset?.(captchaWidgetIdRef.current);
      }
      captchaWidgetIdRef.current = null;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    if (!captchaToken) {
      setNotice("Please complete the CAPTCHA below the Send button.");
      return;
    }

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
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: siteConfig.contact.emailDelivery.serviceId,
          template_id: siteConfig.contact.emailDelivery.templateId,
          user_id: siteConfig.contact.emailDelivery.publicKey,
          template_params: {
            name,
            email,
            message,
            "g-recaptcha-response": captchaToken,
          },
        }),
      });

      if (!response.ok) {
        setNotice("We couldn’t send your message. Please try again or email us directly.");
        return;
      }

      formElement.reset();
      setCaptchaToken("");
      if (captchaWidgetIdRef.current !== null) {
        window.grecaptcha?.reset?.(captchaWidgetIdRef.current);
      }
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
    <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-3"><div className="grid gap-5 sm:grid-cols-2"><label className="block text-sm font-medium text-slate-700">Name<input required name="name" autoComplete="name" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label><label className="block text-sm font-medium text-slate-700">Email<input required type="email" name="email" autoComplete="email" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label></div><label className="block text-sm font-medium text-slate-700">How can we help?<textarea required name="message" rows={6} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" /></label><div className="space-y-3"><button disabled={isSending} type="submit" className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60">{isSending ? "Sending…" : "Send"}</button><div ref={captchaContainerRef} className="min-h-[78px]" aria-label="Human verification" /></div><p className="text-xs text-slate-500">Complete the CAPTCHA above to send your message.</p><p role="status" aria-live="polite" className="text-sm text-slate-600">{notice}</p><p className="text-xs text-slate-500">Your message is sent through EmailJS to our email inbox.</p></form></div></section>
  </div>;
}
