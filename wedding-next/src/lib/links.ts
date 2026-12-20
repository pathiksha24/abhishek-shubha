import { wedding, type VenueId, type WeddingEvent } from "@/content/wedding";

export function mapsLink(id: VenueId) {
  const v = wedding.venues[id];
  return v.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.query)}`;
}

export function mapsEmbed(id: VenueId) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(wedding.venues[id].query)}&z=15&output=embed`;
}

const toGCal = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function calendarLink(e: WeddingEvent) {
  const start = new Date(e.start);
  const end = new Date(start.getTime() + wedding.calendarMinutes * 60_000);
  const v = e.venue ? wedding.venues[e.venue] : null;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.title} – ${wedding.couple.groom.name} & ${wedding.couple.bride.name}`,
    dates: `${toGCal(start)}/${toGCal(end)}`,
    details: e.subtitle,
    location: v ? `${v.name}, ${v.area}` : "",
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Date parts shown in IST regardless of the visitor's timezone */
export function dateParts(iso: string) {
  const d = new Date(iso);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...o }).format(d);
  return { day: f({ day: "2-digit" }), month: f({ month: "short" }).toUpperCase(), year: f({ year: "numeric" }) };
}
