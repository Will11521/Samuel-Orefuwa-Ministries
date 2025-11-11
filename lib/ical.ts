import { siteConfig } from "@/lib/site";
import { addMinutes } from "date-fns";

export type ICalMeta = {
  dtStart: string; // format: YYYYMMDDTHHmmss
  durationMinutes: number;
  rrule?: string;
};

function formatDateForIcs(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0];
}

function addMinutesToDateString(dtStart: string, minutes: number) {
  const year = Number(dtStart.slice(0, 4));
  const month = Number(dtStart.slice(4, 6));
  const day = Number(dtStart.slice(6, 8));
  const hour = Number(dtStart.slice(9, 11));
  const minute = Number(dtStart.slice(11, 13));
  const baseDate = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
  const endDate = addMinutes(baseDate, minutes);
  return formatDateForIcs(endDate).replace("Z", "");
}

export function buildIcsData({
  title,
  description,
  location,
  meta,
}: {
  title: string;
  description: string;
  location: string;
  meta: ICalMeta;
}) {
  const timezone = siteConfig.timezone;
  const dtStart = meta.dtStart;
  const dtEnd = addMinutesToDateString(meta.dtStart, meta.durationMinutes);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Samuel Orefuwa Ministries (Canada)//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `DTSTART;TZID=${timezone}:${dtStart}`,
    `DTEND;TZID=${timezone}:${dtEnd}`,
    `LOCATION:${location}`,
    `UID:${title.replace(/\s+/g, "-").toLowerCase()}@samuelorefuwa.org`,
    `DTSTAMP:${formatDateForIcs(new Date())}`,
  ];

  if (meta.rrule) {
    lines.push(`RRULE:${meta.rrule}`);
  }

  lines.push("END:VEVENT", "END:VCALENDAR");

  return lines.join("\r\n");
}

export function buildIcsLink(params: {
  title: string;
  description: string;
  location: string;
  meta: ICalMeta;
}) {
  const ics = buildIcsData(params);
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}
