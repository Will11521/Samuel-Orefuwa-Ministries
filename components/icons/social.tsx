import type { JSX } from "react";

const ICONS: Record<string, JSX.Element> = {
  facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M13 9h3V6h-3c-1.66 0-3 1.34-3 3v2H8v3h2v6h3v-6h3l1-3h-4V9c0-.55.45-1 1-1z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zm5.25-2.75a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18 5 12 5 12 5s-6 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.16 26.16 0 0 0 2 12a26.16 26.16 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C6 19 12 19 12 19s6 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26.16 26.16 0 0 0 22 12a26.16 26.16 0 0 0-.4-4.8zM10 15V9l5 3z" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M21 7.5a6.5 6.5 0 0 1-4-1.35v7.55a5.3 5.3 0 1 1-5-5.36v2.91a2.4 2.4 0 1 0 1.7 2.3V2h3.3a3.2 3.2 0 0 0 3 2.2z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M12 2a9.8 9.8 0 0 0-8.44 14.86L3 22l5.33-1.5A9.76 9.76 0 0 0 12 22a10 10 0 0 0 0-20zm0 2a8 8 0 0 1 0 16 7.7 7.7 0 0 1-3.66-.94l-.26-.14-3.15.89.9-3.05-.17-.28A8 8 0 0 1 12 4zm-3.32 3.5a.65.65 0 0 0-.46.2 8 8 0 0 0-.82 1 1.37 1.37 0 0 0 .19 1.48 8.6 8.6 0 0 0 1.85 2.2 7.5 7.5 0 0 0 3.62 1.9 1.37 1.37 0 0 0 1.41-.55c.22-.3.45-.63.58-1a.66.66 0 0 0-.08-.6.55.55 0 0 0-.42-.22H14a1 1 0 0 0-.35.08 5.32 5.32 0 0 1-.75.33 6.7 6.7 0 0 1-2.32-2.08l-.17-.25.13-.27a6 6 0 0 0 .25-.82.63.63 0 0 0-.12-.58 6.92 6.92 0 0 0-.84-1 1 1 0 0 0-.4-.23z" />
    </svg>
  ),
};

export type SocialName = keyof typeof ICONS;

export function SocialIcon({ name }: { name: SocialName }) {
  return ICONS[name] ?? null;
}
