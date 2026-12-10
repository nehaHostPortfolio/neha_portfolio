import { useEffect, useState } from "react";
import { INSTAGRAM, YOUTUBE, stories, type Story } from "@/lib/content";

/**
 * Neha adds videos in a Google Sheet. No code or redeploy is needed.
 *
 * One-time setup (developer):
 * 1. Make a Google Sheet with these column headers in row 1:
 *      Event | Title | Video link | Date
 *    "Event" is the function name (Mehendi, Haldi, Retirement, Birthday, Picnic, or a new one).
 *    "Video link" is any YouTube or Instagram reel/post link.
 * 2. File → Share → Publish to web → pick the sheet → "Comma-separated values (.csv)" → Publish.
 * 3. Paste the link it gives you below (or set VITE_VIDEOS_SHEET_CSV in Vercel).
 *
 * After that, every new row Neha adds shows on the site within a few minutes.
 * A new event name in the sheet gets its own page automatically.
 */
export const VIDEOS_SHEET_CSV: string = import.meta.env["VITE_VIDEOS_SHEET_CSV"] ?? "";

export type Video = {
  event: string;
  title: string;
  url: string;
  date?: string | undefined;
  eventName?: string;
};
export type EventInfo = Story & { custom?: boolean };

const HASH_ROUTES = Boolean(import.meta.env["VITE_HASH_ROUTES"]);
export const eventHref = (slug: string) => (HASH_ROUTES ? `#event-${slug}` : `/events/${slug}`);
export const homeHref = (id = "") => (HASH_ROUTES ? `#${id || "top"}` : `/${id ? `#${id}` : ""}`);

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Match a sheet's "Event" cell to a known event: by slug, first word, tag or title. */
export function eventSlugFor(name: string): string {
  const n = slugify(name);
  const hit = stories.find(
    (s) =>
      s.slug === n ||
      n.startsWith(s.slug) ||
      slugify(s.tag) === n ||
      slugify(s.title) === n ||
      slugify(s.tag).startsWith(n),
  );
  return hit ? hit.slug : n;
}

/** Sample rows shown until the sheet is connected. They link to her channels. */
export const sampleVideos: Video[] = [
  { event: "mehendi", title: "Mehendi games with the bride's side", url: INSTAGRAM },
  { event: "mehendi", title: "Dance-off on Mehendi night", url: YOUTUBE },
  { event: "haldi", title: "Haldi morning, full energy", url: INSTAGRAM },
  { event: "haldi", title: "Couple entry at the Haldi", url: YOUTUBE },
  { event: "retirement", title: "Games for The Fading Era", url: INSTAGRAM },
  { event: "birthday", title: "1st birthday stage moments", url: INSTAGRAM },
  { event: "picnic", title: "School picnic activities", url: YOUTUBE },
];

/** Small CSV parser that handles quoted cells with commas and line breaks. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((x) => x.trim()));
}

export function rowsToVideos(rows: string[][]): Video[] {
  const [head, ...body] = rows;
  if (!head) return [];
  const col = (name: string) => head.findIndex((h) => h.trim().toLowerCase().startsWith(name));
  const ei = col("event"),
    ti = col("title"),
    ui = col("video"),
    di = col("date");
  return body
    .map((r) => ({
      event: eventSlugFor(r[ei] ?? ""),
      eventName: (r[ei] ?? "").trim(),
      title: (r[ti] ?? "").trim(),
      url: (r[ui] ?? "").trim(),
      date: di >= 0 ? (r[di] ?? "").trim() : undefined,
    }))
    .filter((v) => v.event && /^https?:\/\//.test(v.url));
}

let cache: Promise<Video[]> | null = null;

/** Videos from the sheet, falling back to samples when it isn't set or can't be read. */
export function useVideos(): { videos: Video[]; live: boolean } {
  const [state, setState] = useState<{ videos: Video[]; live: boolean }>({
    videos: sampleVideos,
    live: false,
  });
  useEffect(() => {
    if (!VIDEOS_SHEET_CSV) return;
    cache ??= fetch(VIDEOS_SHEET_CSV)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => rowsToVideos(parseCsv(t)));
    let on = true;
    cache
      .then((v) => on && v.length && setState({ videos: v, live: true }))
      .catch(() => {
        cache = null;
      });
    return () => {
      on = false;
    };
  }, []);
  return state;
}

/** Known events plus any new event names that appear in the sheet. */
export function allEvents(videos: Video[]): EventInfo[] {
  const known: EventInfo[] = [...stories];
  for (const v of videos) {
    if (!known.some((e) => e.slug === v.event)) {
      const name = v.eventName || v.event;
      known.push({ slug: v.event, tag: name, title: name, img: stories[0]!.img, custom: true });
    }
  }
  return known;
}

export type Embed = { kind: "youtube" | "instagram" | "link"; src: string; thumb?: string };

/** Turn a YouTube or Instagram link into an embeddable player URL. */
export function toEmbed(url: string): Embed {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be" || host.endsWith("youtube.com")) {
      const id =
        host === "youtu.be"
          ? u.pathname.slice(1)
          : (u.searchParams.get("v") ?? u.pathname.match(/\/(shorts|embed|live)\/([\w-]+)/)?.[2]);
      if (id)
        return {
          kind: "youtube",
          src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
          thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        };
    }
    if (host.endsWith("instagram.com")) {
      const m = u.pathname.match(/\/(reel|reels|p|tv)\/([\w-]+)/);
      if (m)
        return {
          kind: "instagram",
          src: `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed`,
        };
    }
  } catch {
    /* not a URL */
  }
  return { kind: "link", src: url };
}

/* ------------------------------------------------------------ testimonials */

/**
 * Client words come from a second tab of the same Google Sheet, published as CSV the same way.
 * Columns: Name | Event | Quote
 */
export const TESTIMONIALS_SHEET_CSV: string = import.meta.env["VITE_TESTIMONIALS_SHEET_CSV"] ?? "";

export type Testimonial = { name: string; event: string; text: string };

let tCache: Promise<Testimonial[]> | null = null;

export function useTestimonials(fallback: Testimonial[]): { items: Testimonial[]; live: boolean } {
  const [state, setState] = useState({ items: fallback, live: false });
  useEffect(() => {
    if (!TESTIMONIALS_SHEET_CSV) return;
    tCache ??= fetch(TESTIMONIALS_SHEET_CSV)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => {
        const [head, ...body] = parseCsv(t);
        if (!head) return [];
        const col = (n: string) => head.findIndex((h) => h.trim().toLowerCase().startsWith(n));
        const ni = col("name"),
          ei = col("event"),
          qi = col("quote");
        return body
          .map((r) => ({
            name: (r[ni] ?? "").trim(),
            event: (r[ei] ?? "").trim(),
            text: (r[qi] ?? "").trim(),
          }))
          .filter((x) => x.name && x.text);
      });
    let on = true;
    tCache
      .then((items) => on && items.length && setState({ items, live: true }))
      .catch(() => {
        tCache = null;
      });
    return () => {
      on = false;
    };
  }, []);
  return state;
}
