"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle, Loader2 } from "lucide-react";
import { newEventId, hasMarketingConsent, trackEvent } from "@/lib/meta-events";
import { BUSINESS } from "@/data/business";

/**
 * Short enquiry form for content/SEO pages: name, WhatsApp number, what you need.
 * Posts to /api/enquiry like every other form, so scoring, notifications and tracking all apply.
 */
export default function InlineLeadForm({
    productName,
    heading = "Get a quote",
    placeholder = "What do you need?",
    source,
}: {
    productName: string;
    heading?: string;
    placeholder?: string;
    source: string;
}) {
    const [f, setF] = useState({ name: "", phone: "", message: "" });
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (f.phone.replace(/\D/g, "").length < 10) {
            setError("Please enter a valid WhatsApp number with at least 10 digits.");
            return;
        }
        setSubmitting(true);
        try {
            let tracking = null;
            try {
                const stored = localStorage.getItem("stitchbyte_tracking");
                if (stored) tracking = JSON.parse(stored);
            } catch {}
            const eventId = newEventId();
            const res = await fetch("/api/enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: f.name,
                    phone: f.phone,
                    message: f.message || undefined,
                    productName,
                    tracking,
                    eventId,
                    marketingConsent: hasMarketingConsent(),
                }),
            });
            const data = await res.json();
            if (!res.ok || !data.success) throw new Error(data.error || "Something went wrong. Please try again.");
            trackEvent("Lead", eventId, { source, offer: productName });
            setDone(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (done) {
        return (
            <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center" role="status">
                <CheckCircle className="w-10 h-10 text-green-600 mx-auto mb-3" />
                <p className="text-xl font-bold text-gray-950 mb-1">Thanks, we have your details.</p>
                <p className="text-gray-600">{BUSINESS.replyPromise}, {BUSINESS.hours}.</p>
            </div>
        );
    }

    const field = "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-950 placeholder:text-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900";
    const id = source.replace(/\W/g, "-");

    return (
        <form onSubmit={submit} className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 text-left" aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="text-2xl font-bold text-gray-950 mb-1">{heading}</h2>
            <p className="text-sm text-gray-500 mb-5">{BUSINESS.replyPromise}, {BUSINESS.hours}.</p>

            <label htmlFor={`${id}-name`} className="block text-sm font-medium text-gray-800 mb-1.5">Your name <span className="text-red-600" aria-hidden="true">*</span></label>
            <input id={`${id}-name`} required maxLength={100} autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={`${field} mb-4`} />

            <label htmlFor={`${id}-phone`} className="block text-sm font-medium text-gray-800 mb-1.5">WhatsApp number <span className="text-red-600" aria-hidden="true">*</span></label>
            <input id={`${id}-phone`} type="tel" inputMode="tel" required maxLength={20} autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={`${field} mb-4`} placeholder="+91 98765 43210" />

            <label htmlFor={`${id}-msg`} className="block text-sm font-medium text-gray-800 mb-1.5">What do you need? <span className="text-gray-400 font-normal">(optional)</span></label>
            <textarea id={`${id}-msg`} rows={3} maxLength={1000} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={`${field} mb-5 resize-none`} placeholder={placeholder} />

            {error && <p role="alert" className="text-sm text-red-600 mb-3">{error}</p>}

            <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-black text-white text-base font-medium rounded-full hover:bg-neutral-800 transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed">
                {submitting ? (<><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>) : "Send my details"}
            </button>
            <p className="text-xs text-gray-500 mt-3 text-center">
                By sending, you agree that StitchByte may contact you about this enquiry. <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>
            </p>
        </form>
    );
}
