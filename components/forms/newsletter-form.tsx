"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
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
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const body = await response.json();
      if (response.ok) {
        setStatus("success");
        setMessage(body.message ?? "You are subscribed.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(body.message ?? "We could not save that email just yet.");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
      setMessage("Something went wrong. Please try again in a moment.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        placeholder="you@example.org"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="w-full rounded-full border border-soft bg-card-strong px-5 py-3 text-sm text-strong placeholder:text-body"
      />
      <Button type="submit" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? "Subscribing…" : "Stay updated"}
      </Button>
      <p className="text-sm text-body" role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
