"use client";

import { useState } from "react";
import { Phone, Mail, MessageSquare, CheckCircle2 } from "lucide-react";

interface EnquiryFormProps {
  carId: string;
  carName: string;
}

export function EnquiryForm({ carId, carName }: EnquiryFormProps) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ car_id: carId, ...form }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to send enquiry.");
      }

      setSuccess(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center text-center py-6 gap-3">
        <CheckCircle2 size={40} className="text-green-500" />
        <h3 className="font-semibold text-gray-900">Enquiry Sent!</h3>
        <p className="text-sm text-gray-500">
          We'll get back to you shortly about the {carName}.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="text-sm text-brand-600 hover:underline mt-2"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <MessageSquare size={16} className="text-brand-600" />
        Enquire About This Car
      </h3>

      <div>
        <label className="label" htmlFor="name">Your Name *</label>
        <input
          id="name" name="name" type="text" required
          value={form.name} onChange={handleChange}
          className="input text-sm" placeholder="John Smith"
        />
      </div>

      <div>
        <label className="label" htmlFor="email">Email *</label>
        <div className="relative">
          <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            id="email" name="email" type="email" required
            value={form.email} onChange={handleChange}
            className="input text-sm pl-9" placeholder="john@example.com"
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="phone">Phone</label>
        <div className="relative">
          <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            id="phone" name="phone" type="tel"
            value={form.phone} onChange={handleChange}
            className="input text-sm pl-9" placeholder="+91 98765 43210"
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="message">Message *</label>
        <textarea
          id="message" name="message" required rows={3}
          value={form.message} onChange={handleChange}
          className="input text-sm resize-none"
          placeholder={`I'm interested in the ${carName}. Please get in touch.`}
        />
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
            </svg>
            Sending…
          </span>
        ) : "Send Enquiry"}
      </button>

      <p className="text-[11px] text-center text-gray-400">
        We'll respond within 1 business day. No spam, ever.
      </p>
    </form>
  );
}
