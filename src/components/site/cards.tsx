import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
} from "motion/react";
import { cn } from "@/lib/utils";
import { occasions, remote, waLink, type Service, type Story } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- shared helpers ---------- */

/** Photo that degrades to a branded tile if the image can't load. */
export function Photo({
  src,
  alt,
  className,
  position,
}: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
}) {
  const [broken, setBroken] = useState(false);
  const [url, setUrl] = useState(src);
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-linear-to-br from-primary/80 via-primary/50 to-marigold/70",
        className,
      )}
    >
      {!broken && (
        <img
          src={url}
          alt={alt}
          loading="lazy"
          onError={() => (remote[url] ? setUrl(remote[url]) : setBroken(true))}
          style={position ? { objectPosition: position } : undefined}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      )}
      {broken && (
        <span className="absolute inset-0 grid place-items-center p-4 text-center font-display text-lg text-primary-foreground/90">
          {alt}
        </span>
      )}
    </div>
  );
}

/** Fades and lifts children into view once. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- 1. Service cards ---------- */

/** A · Spotlight: a soft marigold glow follows the cursor, card lifts on hover. */
export function ServiceSpotlight({ s, i }: { s: Service; i: number }) {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const bg = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, color-mix(in oklch, var(--marigold) 35%, transparent), transparent 70%)`;
  return (
    <Reveal delay={i * 0.06}>
      <motion.a
        href="#contact"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - r.left);
          y.set(e.clientY - r.top);
        }}
        onMouseLeave={() => {
          x.set(-200);
          y.set(-200);
        }}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className={cn(
          "group relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl border-2 bg-card p-7",
          s.lead && "border-primary bg-primary text-primary-foreground",
        )}
      >
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: bg }}
        />
        {s.lead && (
          <span className="relative w-fit rounded-full bg-marigold px-3 py-1 text-xs font-bold text-marigold-foreground">
            Lead service
          </span>
        )}
        <h3 className="relative font-display text-2xl">{s.title}</h3>
        <p className={cn("relative text-sm", s.lead ? "opacity-90" : "text-muted-foreground")}>
          {s.text}
        </p>
        <span className="relative mt-auto pt-3 text-sm font-semibold">
          Enquire{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1.5">→</span>
        </span>
      </motion.a>
    </Reveal>
  );
}

/** B · Bento: the lead service is a large photo tile, the rest fill around it. */
export function ServiceBento({ items, photo }: { items: Service[]; photo: string }) {
  const lead = items[0]!;
  const rest = items.slice(1);
  return (
    <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
      <Reveal className="md:col-span-2 md:row-span-2">
        <a
          href="#contact"
          className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl text-background"
        >
          <Photo src={photo} alt="Neha hosting on stage" className="absolute! inset-0" />
          <div className="absolute inset-0 bg-linear-to-t from-foreground via-foreground/40 to-transparent" />
          <div className="relative p-8">
            <span className="rounded-full bg-marigold px-3 py-1 text-xs font-bold text-marigold-foreground">
              Lead service
            </span>
            <h3 className="mt-4 font-display text-4xl">{lead.title}</h3>
            <p className="mt-2 max-w-sm opacity-90">{lead.text}</p>
          </div>
        </a>
      </Reveal>
      {rest.slice(0, 4).map((s, i) => (
        <Reveal key={s.title} delay={0.08 * (i + 1)}>
          <a
            href="#contact"
            className={cn(
              "group flex h-full flex-col justify-between gap-6 rounded-3xl p-6 transition-colors",
              i % 3 === 0
                ? "bg-marigold text-marigold-foreground"
                : "border-2 bg-card hover:border-primary",
            )}
          >
            <span className="font-display text-5xl opacity-25 transition-opacity group-hover:opacity-60">
              {String(i + 2).padStart(2, "0")}
            </span>
            <div>
              <h4 className="font-display text-xl">{s.title}</h4>
              <p className="mt-1 text-sm opacity-80">{s.text}</p>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

/** C · Expanding row: hover or tap a row to open its description. */
export function ServiceAccordionRows({ items }: { items: Service[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="divide-y-2 border-y-2">
      {items.map((s, i) => (
        <li key={s.title} onMouseEnter={() => setOpen(i)}>
          <button
            type="button"
            onClick={() => setOpen(i)}
            className="flex w-full items-center gap-6 py-6 text-left"
            aria-expanded={open === i}
          >
            <span className="w-10 font-display text-xl text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className={cn(
                "flex-1 font-display text-2xl transition-colors md:text-4xl",
                open === i && "text-primary",
              )}
            >
              {s.title}
            </span>
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-3xl">
              +
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease }}
                className="overflow-hidden pl-16 text-muted-foreground"
              >
                <span className="block pb-6 text-lg">{s.text}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}

/* ---------- 2. Event / story cards ---------- */

/** A · Tilt: card tilts toward the cursor in 3D, caption slides up. */
export function StoryTilt({ s, i }: { s: Story; i: number }) {
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });
  return (
    <Reveal delay={i * 0.08}>
      <motion.figure
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
        }}
        onMouseLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        className="group relative aspect-[4/5] overflow-hidden rounded-3xl"
      >
        <Photo src={s.img} alt={s.title} className="absolute! inset-0" />
        <figcaption className="absolute inset-x-0 bottom-0 translate-y-6 bg-linear-to-t from-foreground to-transparent p-5 text-background transition-transform duration-500 group-hover:translate-y-0">
          <span className="text-xs font-bold uppercase text-marigold">{s.tag}</span>
          <p className="font-display text-xl">{s.title}</p>
          <p className="text-sm opacity-0 transition-opacity duration-500 group-hover:opacity-80">
            {s.place ?? "View the story →"}
          </p>
        </figcaption>
      </motion.figure>
    </Reveal>
  );
}

/** B · Polaroid: tilted instant prints that straighten and lift on hover. */
export function StoryPolaroid({ s, i }: { s: Story; i: number }) {
  const r = [-4, 3, -2, 4, -3][i % 5] ?? 0;
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: r }}
      whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 180, damping: 16, delay: i * 0.07 }}
      className="group relative rounded-sm bg-white p-3 pb-5 shadow-[6px_8px_0_var(--color-foreground)] ring-2 ring-foreground"
    >
      <Photo src={s.img} alt={s.title} className="aspect-square" />
      <figcaption className="mt-3 px-1 text-foreground">
        <span className="text-xs font-bold uppercase text-primary">{s.tag}</span>
        <p className="font-display text-lg leading-tight">{s.title}</p>
      </figcaption>
    </motion.figure>
  );
}

/** C · Scroll strip: cards drift sideways as the section scrolls past. */
export function StoryScrollStrip({ items }: { items: Story[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-38%"]);
  return (
    <div ref={ref} className="overflow-hidden py-4">
      <motion.div style={{ x }} className="flex w-max gap-5">
        {[...items, ...items].map((s, i) => (
          <figure
            key={i}
            className="group relative h-[380px] w-[300px] shrink-0 overflow-hidden rounded-[2rem]"
          >
            <Photo src={s.img} alt={s.title} className="absolute! inset-0" />
            <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/85 p-4 backdrop-blur-md">
              <span className="text-xs font-bold uppercase text-primary">{s.tag}</span>
              <p className="font-display text-lg">{s.title}</p>
            </figcaption>
          </figure>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- 3. Testimonial cards ---------- */

export function QuoteBig({ text, name, event }: { text: string; name: string; event: string }) {
  return (
    <Reveal>
      <figure className="relative overflow-hidden rounded-[2rem] bg-primary p-10 text-primary-foreground md:p-14">
        <span
          aria-hidden
          className="absolute -top-10 left-6 font-display text-[12rem] leading-none text-marigold/40"
        >
          “
        </span>
        <blockquote className="relative font-display text-2xl italic leading-snug md:text-3xl">
          {text}
        </blockquote>
        <figcaption className="relative mt-8 flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-full bg-marigold font-display text-xl text-marigold-foreground">
            {name[0]}
          </span>
          <span>
            <b className="block">{name}</b>
            <span className="text-sm opacity-80">{event}</span>
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function QuoteChat({
  text,
  name,
  event,
  i,
}: {
  text: string;
  name: string;
  event: string;
  i: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 200, damping: 18, delay: i * 0.15 }}
      className={cn(
        "max-w-md rounded-3xl p-6 shadow-lg",
        i % 2
          ? "ml-auto rounded-br-md bg-marigold text-marigold-foreground"
          : "rounded-bl-md border-2 bg-card",
      )}
    >
      <blockquote>{text}</blockquote>
      <figcaption className="mt-3 text-sm font-semibold">
        {name} <span className="font-normal opacity-70">· {event}</span>
      </figcaption>
    </motion.figure>
  );
}

/* ---------- 4. Reel cards ---------- */

export function ReelCard({ s, href, i }: { s: Story; href: string; i: number }) {
  return (
    <Reveal delay={i * 0.08}>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group relative block aspect-[9/16] overflow-hidden rounded-[2rem] ring-4 ring-foreground"
      >
        <Photo src={s.img} alt={s.title} className="absolute! inset-0" />
        <div className="absolute inset-0 bg-linear-to-b from-foreground/10 via-transparent to-foreground/80" />
        <motion.span
          whileHover={{ scale: 1.15 }}
          className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background/90 text-2xl text-primary shadow-xl"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-background/40 motion-reduce:animate-none" />
          ▶
        </motion.span>
        <p className="absolute bottom-5 left-5 right-5 font-display text-lg text-background">
          {s.title}
        </p>
      </a>
    </Reveal>
  );
}

/* ---------- 5. Package cards ---------- */

export function PackageCard({
  name,
  text,
  items,
  featured,
  i,
}: {
  name: string;
  text: string;
  items: string[];
  featured?: boolean;
  i: number;
}) {
  return (
    <Reveal delay={i * 0.1} className="h-full">
      <div
        className={cn(
          "relative h-full rounded-[2rem] p-[2px]",
          featured ? "bg-conic from-primary via-marigold to-primary" : "bg-border",
        )}
      >
        {featured && (
          <motion.div
            aria-hidden
            className="absolute -inset-1 -z-10 rounded-[2rem] bg-linear-to-r from-primary to-marigold opacity-40 blur-xl"
            animate={{ opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        )}
        <div className="flex h-full flex-col rounded-[calc(2rem-2px)] bg-card p-8">
          {featured && (
            <span className="mb-4 w-fit rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
              Most booked
            </span>
          )}
          <h3 className="font-display text-3xl">{name}</h3>
          <p className="mt-2 text-muted-foreground">{text}</p>
          <ul className="my-6 space-y-2 text-sm">
            {items.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="text-primary">✦</span>
                {t}
              </li>
            ))}
          </ul>
          <a
            href={waLink(`Hi Neha! I'd like a quote for: ${name}`)}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "mt-auto rounded-full py-3 text-center font-semibold transition-transform hover:scale-[1.03]",
              featured ? "bg-primary text-primary-foreground" : "border-2",
            )}
          >
            Get a quote
          </a>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- 6. Process timeline ---------- */

export function ProcessTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <ol ref={ref} className="relative grid gap-8 md:grid-cols-4">
      <div className="absolute left-0 right-0 top-6 hidden h-1 rounded bg-border md:block">
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left rounded bg-linear-to-r from-primary to-marigold"
        />
      </div>
      {steps.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.12}>
          <li className="relative">
            <span className="relative grid size-12 place-items-center rounded-full bg-primary font-mono text-sm text-primary-foreground ring-8 ring-background">
              {i + 1}
            </span>
            <h4 className="mt-5 text-xl font-semibold tracking-[-0.02em]">{s.title}</h4>
            <p className="mt-1 text-muted-foreground">{s.text}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

/* ---------- 7. Marquee + CTA ---------- */

export function Marquee({ reverse }: { reverse?: boolean }) {
  const row = [...occasions, ...occasions];
  return (
    <div className="flex overflow-hidden border-y-2 border-foreground bg-marigold py-4 text-marigold-foreground">
      <motion.div
        className="flex shrink-0 gap-8 pr-8"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {row.map((o, i) => (
          <span key={i} className="whitespace-nowrap font-display text-3xl">
            {o} <span className="text-primary">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function CtaCard() {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground px-8 py-16 text-center text-background md:px-16">
        <motion.div
          aria-hidden
          className="absolute -left-20 -top-20 size-72 rounded-full bg-primary/50 blur-3xl"
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -bottom-24 -right-16 size-80 rounded-full bg-marigold/40 blur-3xl"
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <h3 className="relative mx-auto max-w-2xl font-display text-4xl md:text-6xl">
          Planning something worth <em className="text-marigold">remembering?</em>
        </h3>
        <p className="relative mx-auto mt-4 max-w-md opacity-80">
          Tell Neha your date and city. She'll come back with availability and ideas.
        </p>
        <motion.a
          href={waLink()}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.97 }}
          className="relative mt-8 inline-block rounded-full bg-primary px-10 py-4 font-semibold text-primary-foreground shadow-2xl"
        >
          Check my date on WhatsApp
        </motion.a>
      </div>
    </Reveal>
  );
}
