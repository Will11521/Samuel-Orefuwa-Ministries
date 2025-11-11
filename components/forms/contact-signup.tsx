"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

export function ContactSignupForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (response.ok) {
        setStatus("success");
        setMessage(data.message ?? "We have received your email.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message ?? "Please try again later.");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
      setMessage("Unable to submit right now. Please try again soon.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" aria-label="Join the email list">
      <label htmlFor="contact-email" className="text-sm font-semibold text-white">
        Email address
      </label>
      <input
        id="contact-email"
        type="email"
        name="email"
        required
        value={email}
        placeholder="you@example.com"
        onChange={(event) => setEmail(event.target.value)}
        className="w-full rounded-full border border-white/20 bg-neutral-950/60 px-5 py-3 text-sm text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
      />
      <Button type="submit" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? "Submitting..." : "Subscribe for updates"}
      </Button>
      <p className="text-sm text-white/70" role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
