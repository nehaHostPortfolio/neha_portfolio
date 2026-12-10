import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Photo } from "@/components/site/cards";
import { stories } from "@/lib/content";
import { toEmbed, type Video } from "@/lib/videos";
import { cn } from "@/lib/utils";

/**
 * Horizontal row with a visible scrollbar, arrow buttons and arrow-key support.
 * Children should be fixed-width items; each snaps into place.
 */
export function Carousel({
  children,
  dark,
  label,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => {
    update();
    const el = ref.current;
    const ro = new ResizeObserver(update);
    if (el) ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const go = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const btn = cn(
    "grid size-11 place-items-center rounded-full border text-lg transition disabled:opacity-30",
    dark
      ? "border-white/25 text-background hover:bg-white hover:text-foreground"
      : "hover:bg-foreground hover:text-background",
  );
  return (
    <div className={className}>
      <div className="mb-5 flex items-center justify-end gap-2 px-5 md:px-10 xl:px-16">
        <button
          type="button"
          aria-label="Scroll left"
          className={btn}
          disabled={edge.start}
          onClick={() => go(-1)}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Scroll right"
          className={btn}
          disabled={edge.end}
          onClick={() => go(1)}
        >
          →
        </button>
      </div>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className={cn(
          "flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 pb-5 outline-none md:scroll-px-10 md:px-10 xl:scroll-px-16 xl:px-16",
          "[scrollbar-width:thin] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-full",
          dark
            ? "[scrollbar-color:oklch(0.78_0.17_65)_rgba(255,255,255,.12)] [&::-webkit-scrollbar-thumb]:bg-marigold [&::-webkit-scrollbar-track]:bg-white/10"
            : "[scrollbar-color:var(--color-primary)_var(--color-border)] [&::-webkit-scrollbar-thumb]:bg-primary [&::-webkit-scrollbar-track]:bg-border",
          "[&::-webkit-scrollbar-track]:rounded-full",
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Thumbnail for a video: YouTube's own frame when available, else the event photo. */
export function videoThumb(v: Video) {
  return toEmbed(v.url).thumb ?? stories.find((s) => s.slug === v.event)?.img ?? stories[0]!.img;
}

export function VideoCard({
  v,
  onOpen,
  eventName,
  className,
}: {
  v: Video;
  onOpen: (v: Video) => void;
  eventName?: string;
  className?: string;
}) {
  const kind = toEmbed(v.url).kind;
  return (
    <button
      type="button"
      onClick={() => onOpen(v)}
      className={cn("group block w-full shrink-0 snap-start text-left", className)}
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-foreground">
        <Photo src={videoThumb(v)} alt={v.title} className="absolute! inset-0" position="50% 25%" />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/5 to-transparent" />
        <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg text-primary shadow-xl transition group-hover:scale-110">
          ▶
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] uppercase text-white backdrop-blur">
          {kind === "youtube" ? "YouTube" : kind === "instagram" ? "Reel" : "Video"}
        </span>
        <p className="absolute inset-x-3 bottom-3 text-sm font-semibold leading-snug text-white">
          {v.title}
        </p>
      </div>
      {eventName && <p className="mt-2.5 text-sm opacity-70">{eventName}</p>}
    </button>
  );
}

/** Plays YouTube and Instagram links in place; other links open in a new tab. */
export function VideoModal({ v, onClose }: { v: Video | null; onClose: () => void }) {
  useEffect(() => {
    if (!v) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [v, onClose]);
  const e = v ? toEmbed(v.url) : null;
  return (
    <AnimatePresence>
      {v && e && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(ev) => ev.stopPropagation()}
            className="relative w-full max-w-[420px]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-white text-foreground"
            >
              ✕
            </button>
            {e.kind === "link" ? (
              <div className="rounded-3xl bg-background p-8 text-center">
                <p className="text-lg font-semibold">{v.title}</p>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
                >
                  Watch on {v.url.includes("instagram") ? "Instagram" : "YouTube"}
                </a>
              </div>
            ) : (
              <div className="aspect-[9/16] max-h-[82svh] overflow-hidden rounded-3xl bg-black">
                <iframe
                  src={e.src}
                  title={v.title}
                  className="size-full"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            )}
            <a
              href={v.url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block text-center text-sm text-white/80 underline"
            >
              Open original
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
