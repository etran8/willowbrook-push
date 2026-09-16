"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { services } from "@/lib/site-data";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // Recorded once on mount; a genuine visitor takes at least a couple of
  // seconds to fill this out, so a near-zero elapsed time is a strong bot
  // signal we check server-side alongside the honeypot field below.
  const loadedAt = useRef(Date.now());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      preferredDate: formData.get("preferredDate"),
      message: formData.get("message"),
      // Honeypot: real visitors never see or fill this field (visually hidden
      // and skipped by screen readers), so a filled value means a bot.
      companyWebsite: formData.get("companyWebsite"),
      loadedAt: loadedAt.current,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong. Please try again or call us.");
        return;
      }

      setStatus("success");
      form.reset();
      loadedAt.current = Date.now();
    } catch {
      setStatus("error");
      setErrorMessage("We couldn't reach the server. Please try again or call us directly.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-brand-600" aria-hidden="true" />
        <h3 className="text-lg font-semibold text-brand-950">Request Sent</h3>
        <p className="text-sm text-brand-700">
          Thanks for reaching out — our front desk will call or email you within one business day
          to confirm your appointment.
        </p>
        <Button variant="outline" type="button" onClick={() => setStatus("idle")}>
          Send Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field: hidden from sighted users and skipped by keyboard
          tab order and screen readers via aria-hidden + tabIndex, but bots
          that fill every field will trip it. */}
      <div className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input
          type="text"
          id="companyWebsite"
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-brand-950">
            Full Name <span className="text-coral-700">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-1.5 block w-full rounded-lg border-brand-200 shadow-sm focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-brand-950">
            Phone Number <span className="text-coral-700">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className="mt-1.5 block w-full rounded-lg border-brand-200 shadow-sm focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-brand-950">
          Email Address <span className="text-coral-700">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1.5 block w-full rounded-lg border-brand-200 shadow-sm focus:border-brand-500 focus:ring-brand-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-brand-950">
            Reason for Visit
          </label>
          <select
            id="service"
            name="service"
            defaultValue=""
            className="mt-1.5 block w-full rounded-lg border-brand-200 shadow-sm focus:border-brand-500 focus:ring-brand-500"
          >
            <option value="">Select an option</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="New patient exam">New patient exam</option>
            <option value="Not sure">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="preferredDate" className="block text-sm font-medium text-brand-950">
            Preferred Date
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            className="mt-1.5 block w-full rounded-lg border-brand-200 shadow-sm focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-brand-950">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us what's going on, or any scheduling notes."
          className="mt-1.5 block w-full rounded-lg border-brand-200 shadow-sm focus:border-brand-500 focus:ring-brand-500"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-coral-200 bg-coral-50 p-4 text-sm text-coral-800"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      )}

      <Button type="submit" variant="primary" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {status === "submitting" ? "Sending..." : "Request Appointment"}
      </Button>
      <p className="text-xs text-brand-500">
        This form is for scheduling requests, not emergencies. For a dental emergency, please call
        us directly.
      </p>
    </form>
  );
}
