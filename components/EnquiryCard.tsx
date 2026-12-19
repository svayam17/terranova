"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useDragControls, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronUp, X } from "lucide-react";
import {
  enquiryContextFor,
  isContact,
  materialOptions,
  replyPromise,
  whatsappLink,
  type EnquiryContext
} from "@/lib/enquiry";
import { site } from "@/lib/site";

/*
 * Slide-in enquiry card. Appears once per visit when a reader is past half of a
 * page and has been on it 20 seconds, or a few seconds into their second page.
 * Never covers the page, never on Contact. Closing hides it for 7 days;
 * sending hides it for good on this device.
 *
 * The gold line on top is a 5-second timer. When it runs out the card folds
 * into a small tab that reopens it. Hovering pauses the timer; clicking or
 * typing into the card stops it for good.
 */

const SCROLL_POINT = 0.5;
const MIN_SECONDS = 20;
const SECOND_PAGE_DELAY_MS = 4000;
const SNOOZE_DAYS = 7;
const TIMER_SECONDS = 5;

const K = {
  sent: "tn_enquiry_sent",
  snoozed: "tn_enquiry_snoozed_until",
  shown: "tn_enquiry_shown",
  pages: "tn_pages",
  source: "tn_source"
};

type Step = 1 | 2 | "done" | "fallback";

const store = {
  get(s: Storage, k: string) {
    try {
      return s.getItem(k);
    } catch {
      return null;
    }
  },
  set(s: Storage, k: string, v: string) {
    try {
      s.setItem(k, v);
    } catch {
      /* private mode: the card simply shows again next time */
    }
  }
};

function track(event: string, detail: Record<string, string> = {}) {
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  w.dataLayer?.push({ event, ...detail });
  w.gtag?.("event", event, detail);
}

const newLeadId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10);

export default function EnquiryCard() {
  const pathname = usePathname() || "/";
  const reduce = useReducedMotion();
  const drag = useDragControls();
  const pageCtx = useMemo(() => enquiryContextFor(pathname), [pathname]);

  const [open, setOpen] = useState(false);
  // Wording is frozen when the card opens so it doesn't change under someone typing.
  const [ctx, setCtx] = useState<EnquiryContext | null>(null);
  const [step, setStep] = useState<Step>(1);
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [material, setMaterial] = useState("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [engaged, setEngaged] = useState(false); // clicked or typed: timer off
  const [hovering, setHovering] = useState(false);
  const leadId = useRef("");

  /* Remember where the visitor came from and which pages they read. */
  useEffect(() => {
    if (!store.get(sessionStorage, K.source)) {
      const params = new URLSearchParams(window.location.search);
      const utm = params.get("utm_source");
      let ref = "";
      try {
        ref = document.referrer ? new URL(document.referrer).hostname : "";
      } catch {
        ref = "";
      }
      const source = utm ? `${utm}${params.get("utm_campaign") ? ` / ${params.get("utm_campaign")}` : ""}` : ref && ref !== window.location.hostname ? ref : "direct";
      store.set(sessionStorage, K.source, source);
    }
    const pages: string[] = JSON.parse(store.get(sessionStorage, K.pages) || "[]");
    if (pages[pages.length - 1] !== pathname) store.set(sessionStorage, K.pages, JSON.stringify([...pages, pathname].slice(-20)));
  }, [pathname]);

  const show = useCallback(() => {
    leadId.current = leadId.current || newLeadId();
    setCtx(pageCtx);
    setMaterial(pageCtx?.material ?? "");
    setOpen(true);
    store.set(sessionStorage, K.shown, "1");
    track("enquiry_card_shown", { page: pathname });
  }, [pageCtx, pathname]);

  /* Decide when to appear on this page. */
  useEffect(() => {
    if (!pageCtx || open) return;
    if (store.get(localStorage, K.sent)) return;
    if (Number(store.get(localStorage, K.snoozed) || 0) > Date.now()) return;
    if (store.get(sessionStorage, K.shown)) return;

    const pages: string[] = JSON.parse(store.get(sessionStorage, K.pages) || "[]");
    if (new Set(pages).size >= 2) {
      const t = window.setTimeout(show, SECOND_PAGE_DELAY_MS);
      return () => window.clearTimeout(t);
    }

    const start = Date.now();
    const timer = window.setInterval(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 1;
      if (progress >= SCROLL_POINT && Date.now() - start >= MIN_SECONDS * 1000) {
        window.clearInterval(timer);
        show();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [pageCtx, open, show]);

  /* Leave if the visitor navigates to Contact. */
  useEffect(() => {
    if (!pageCtx && open) setOpen(false);
  }, [pageCtx, open]);

  const close = useCallback(() => {
    setOpen(false);
    if (step === "done") return;
    store.set(localStorage, K.snoozed, String(Date.now() + SNOOZE_DAYS * 86400000));
    track("enquiry_card_closed", { step: String(step) });
  }, [step]);

  const minimize = useCallback(() => {
    setMinimized(true);
    setHovering(false);
    track("enquiry_card_minimized", { page: pathname });
  }, [pathname]);

  const expand = useCallback(() => {
    setMinimized(false);
    setEngaged(true); // reopened on purpose: no timer this time
    track("enquiry_card_reopened", { page: pathname });
  }, [pathname]);

  useEffect(() => {
    if (!open || minimized) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, minimized, close]);

  async function send(n: 1 | 2) {
    setSending(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: n,
          leadId: leadId.current,
          contact: contact.trim(),
          name: name.trim(),
          material,
          note: note.trim(),
          website,
          page: pathname,
          subject: ctx?.subject ?? "",
          pagesViewed: JSON.parse(store.get(sessionStorage, K.pages) || "[]"),
          source: store.get(sessionStorage, K.source) ?? ""
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) return "ok" as const;
      if (data.error && res.status !== 503 && res.status !== 502) {
        setError(data.error);
        return "error" as const;
      }
      return "fallback" as const;
    } catch {
      return "fallback" as const;
    } finally {
      setSending(false);
    }
  }

  async function submitContact(e: React.FormEvent) {
    e.preventDefault();
    if (!isContact(contact)) {
      setError("Enter a phone number or email");
      return;
    }
    setError("");
    const r = await send(1);
    if (r === "ok") {
      store.set(localStorage, K.sent, "1");
      track("enquiry_contact_sent", { page: pathname });
      setStep(2);
    } else if (r === "fallback") setStep("fallback");
  }

  async function submitDetails(e: React.FormEvent) {
    e.preventDefault();
    const r = await send(2);
    if (r === "ok") {
      track("enquiry_details_sent", { page: pathname, material });
      setStep("done");
    } else if (r === "fallback") setStep("fallback");
  }

  const wa = whatsappLink(ctx, { name: name.trim(), material, note: note.trim() });
  const field =
    "w-full border border-ivory/15 bg-ivory/[0.04] px-4 py-3 text-[0.9rem] text-ivory placeholder:text-ivory/40 outline-none transition-colors focus:border-bronze";

  return (
    <AnimatePresence mode="wait">
      {open && ctx && minimized && (
        <motion.div
          key="enquiry-tab"
          className="fixed bottom-3 right-3 z-[70] flex items-center rounded-full bg-charcoal text-ivory ring-1 ring-ivory/10 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)] sm:bottom-6 sm:right-6"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: reduce ? 0.2 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            onClick={expand}
            aria-label={`Open enquiry: ${ctx.kicker}`}
            className="group flex items-center gap-3 py-3 pl-5 pr-2 text-[0.85rem]"
          >
            <span className="h-2 w-2 rounded-full bg-bronze" aria-hidden="true" />
            {ctx.kicker}
            <ChevronUp size={16} className="text-ivory/60 transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
          <button type="button" onClick={close} aria-label="Close" className="py-3 pl-2 pr-4 text-ivory/50 transition-colors hover:text-ivory">
            <X size={15} />
          </button>
        </motion.div>
      )}
      {open && ctx && !minimized && (
        <motion.aside
          key="enquiry-card"
          role="dialog"
          aria-labelledby="enquiry-title"
          data-lenis-prevent
          className="fixed inset-x-3 bottom-3 z-[70] max-h-[70vh] overflow-y-auto bg-charcoal text-ivory shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[22rem]"
          initial={reduce ? { opacity: 0 } : { y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: "110%", opacity: 0 }}
          transition={{ duration: reduce ? 0.2 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          drag="y"
          dragListener={false}
          dragControls={drag}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.7 }}
          onDragEnd={(_, info) => info.offset.y > 80 && close()}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onPointerDown={() => setEngaged(true)}
          onFocus={() => setEngaged(true)}
        >
          {/* Gold accent line, doubling as the 5-second timer before the card folds away */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-ivory/10" aria-hidden="true">
            <div
              key={step === 1 && !engaged ? "running" : "still"}
              className="h-full origin-left bg-bronze"
              style={
                step === 1 && !engaged
                  ? {
                      animation: `tn-timer ${TIMER_SECONDS}s linear forwards`,
                      animationPlayState: hovering ? "paused" : "running"
                    }
                  : undefined
              }
              onAnimationEnd={minimize}
            />
          </div>
          {/* Swipe-down handle (phones) */}
          <div
            className="flex touch-none justify-center pt-2 sm:hidden"
            onPointerDown={(e) => drag.start(e)}
            aria-hidden="true"
          >
            <span className="h-1 w-10 rounded-full bg-ivory/25" />
          </div>

          <div className="p-6 pt-4 sm:pt-6">
            <div className="flex items-start justify-between gap-4">
              <p className="t-small text-sand">{ctx.kicker}</p>
              <button type="button" onClick={close} aria-label="Close" className="-m-2 p-2 text-ivory/70 transition-colors hover:text-ivory">
                <X size={18} />
              </button>
            </div>

            {step === 1 && (
              <form onSubmit={submitContact} noValidate>
                <h2 id="enquiry-title" className="mt-3 font-serif text-[1.65rem] leading-[1.1]">
                  {ctx.headline}
                </h2>
                <label htmlFor="enquiry-contact" className="sr-only">Phone or email</label>
                <input
                  id="enquiry-contact"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    setError("");
                  }}
                  placeholder="Phone or email"
                  autoComplete="on"
                  aria-invalid={!!error}
                  aria-describedby={error ? "enquiry-error" : undefined}
                  className={`${field} mt-5`}
                />
                {/* Honeypot, hidden from people and screen readers */}
                <div aria-hidden="true" className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
                  <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
                </div>
                {error && (
                  <p id="enquiry-error" role="alert" className="mt-2 text-[0.8rem] text-[#E8A08F]">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="mt-4 flex w-full items-center justify-between rounded-full bg-bronze px-6 py-3.5 text-sm text-ivory transition-colors hover:bg-sand hover:text-charcoal disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Get a callback"} <ArrowUpRight size={16} />
                </button>
                <p className="mt-4 text-center text-[0.8rem] text-ivory/55">
                  or{" "}
                  <a href={wa} target="_blank" rel="noopener" onClick={() => track("enquiry_whatsapp", { page: pathname })} className="underline underline-offset-4 hover:text-ivory">
                    WhatsApp Amit
                  </a>
                </p>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={submitDetails} noValidate>
                <h2 id="enquiry-title" className="mt-3 font-serif text-[1.65rem] leading-[1.1]">
                  Thanks. A little more helps us prepare.
                </h2>
                <label htmlFor="enquiry-name" className="sr-only">Your name</label>
                <input id="enquiry-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" className={`${field} mt-5`} />
                <label htmlFor="enquiry-material" className="sr-only">Material</label>
                <select
                  id="enquiry-material"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className={`${field} mt-2 appearance-none ${material ? "" : "text-ivory/40"}`}
                >
                  <option value="" className="text-charcoal">What do you need?</option>
                  {materialOptions.map((m) => (
                    <option key={m} value={m} className="text-charcoal">{m}</option>
                  ))}
                </select>
                <label htmlFor="enquiry-note" className="sr-only">Project, city and quantity</label>
                <textarea
                  id="enquiry-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Project, city, quantity (optional)"
                  rows={2}
                  className={`${field} mt-2 resize-none`}
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="mt-4 flex w-full items-center justify-between rounded-full bg-bronze px-6 py-3.5 text-sm text-ivory transition-colors hover:bg-sand hover:text-charcoal disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send requirement"} <ArrowUpRight size={16} />
                </button>
                <button type="button" onClick={() => setStep("done")} className="mt-3 w-full text-center text-[0.8rem] text-ivory/55 hover:text-ivory">
                  Skip, just call me
                </button>
              </form>
            )}

            {step === "done" && (
              <div>
                <h2 id="enquiry-title" className="mt-3 font-serif text-[1.65rem] leading-[1.1]">Thank you.</h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ivory/75" role="status">{replyPromise}</p>
              </div>
            )}

            {step === "fallback" && (
              <div>
                <h2 id="enquiry-title" className="mt-3 font-serif text-[1.65rem] leading-[1.1]">Reach us directly.</h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ivory/75" role="status">
                  The form couldn&apos;t send just now. Your message is ready on WhatsApp, or email us.
                </p>
                <a href={wa} target="_blank" rel="noopener" className="mt-5 flex w-full items-center justify-between rounded-full bg-bronze px-6 py-3.5 text-sm text-ivory transition-colors hover:bg-sand hover:text-charcoal">
                  Open WhatsApp <ArrowUpRight size={16} />
                </a>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Enquiry${ctx.subject ? `: ${ctx.subject}` : ""}`)}&body=${encodeURIComponent(`Contact: ${contact}\n${material ? `Material: ${material}\n` : ""}${note ? `Details: ${note}\n` : ""}`)}`}
                  className="mt-3 block text-center text-[0.8rem] text-ivory/55 underline underline-offset-4 hover:text-ivory"
                >
                  Email {site.email}
                </a>
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
