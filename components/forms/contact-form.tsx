"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("success");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label="Contact form">
      <div>
        <label htmlFor="contact-name" className="text-sm font-semibold text-strong">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          required
          className="mt-1 w-full rounded-xl border border-soft bg-card-strong px-4 py-3 text-sm text-strong"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="text-sm font-semibold text-strong">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-xl border border-soft bg-card-strong px-4 py-3 text-sm text-strong"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-semibold text-strong">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          className="mt-1 w-full rounded-xl border border-soft bg-card-strong px-4 py-3 text-sm text-strong"
          placeholder="Tell us how we can stand with you"
        />
      </div>
      <Button type="submit" className="w-full">
        Send message
      </Button>
      {status === "success" ? <p className="text-sm text-body">Thanks! We will respond shortly.</p> : null}
    </form>
  );
}
