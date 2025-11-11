"use client";

import { useId, useState } from "react";
import { visitLocations } from "@/lib/content";

export function PlanVisitModal() {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  return (
    <div>
      <button
        type="button"
        className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white"
        onClick={() => setOpen(true)}
      >
        Plan a visit
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-white/10 bg-neutral-950 p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id={titleId} className="text-xl font-semibold text-white">
                Visit details
              </h2>
              <button
                type="button"
                className="rounded-full border border-white/20 px-3 py-1 text-xs text-white"
                onClick={() => setOpen(false)}
                aria-label="Close plan visit modal"
              >
                Close
              </button>
            </div>
            <p className="mt-3 text-sm text-white/70">
              Choose your city and we will email parking, childcare, and team contact information within 24 hours.
            </p>
            <ul className="mt-5 space-y-3">
              {visitLocations.map((location) => (
                <li key={location.city} className="rounded-2xl border border-white/10 bg-neutral-900/60 p-4">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-300">{location.city}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{location.venue}</p>
                  <p className="text-sm text-white/70">{location.rhythm}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
