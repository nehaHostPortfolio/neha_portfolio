import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { BorderBeam } from "@/components/magicui/border-beam";
import { ShineBorder } from "@/components/magicui/shine-border";
import { WordRotate } from "@/components/magicui/word-rotate";
import { NumberTicker } from "@/components/magicui/number-ticker";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Photo, ProcessTimeline } from "@/components/site/cards";
import {
  Accent,
  Footer,
  GOLD,
  Label,
  Logo,
  PINK,
  Section,
  sections,
} from "@/components/site/chrome";
import { Carousel, VideoCard, VideoModal } from "@/components/site/media";
import { ServiceSheet } from "@/components/site/ServiceSheet";
import {
  EMAIL,
  INSTAGRAM,
  PHONE,
  YOUTUBE,
  faqs,
  insta,
  occasions,
  photos,
  quotes,
  remotePhotos,
  services,
  steps,
  stories,
  waLink,
  type Service,
} from "@/lib/content";
import { allEvents, eventHref, useTestimonials, useVideos, type Video } from "@/lib/videos";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neha Padwal · Wedding Host & Anchor | Livingmiedream" },
      {
        name: "description",
        content:
          "Warm, quick-witted wedding hosting and anchoring in Jammu and beyond. Mehendi, haldi, sangeet, receptions and corporate events.",
      },
      { property: "og:image", content: remotePhotos.hero },
      { name: "twitter:image", content: remotePhotos.hero },
    ],
  }),
  component: Index,
});

const ease = [0.22, 1, 0.36, 1] as const;

/** Hero slides: her own stage photo first, then the celebrations. */
const slides = [
  { title: "Wedding stage", tag: "Wedding hosting", img: photos.hero },
  ...stories.map((s) => ({ title: s.title, tag: s.tag, img: s.img })),
];

export function Index() {
  const [slide, setSlide] = useState(0);
  const [pastHero, setPastHero] = useState(false);
  const [active, setActive] = useState<string>("");
  const { videos } = useVideos();
  const [playing, setPlaying] = useState<Video | null>(null);
  const [openService, setOpenService] = useState<Service | null>(null);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [slide]);

  useEffect(() => {
    // Only the desktop sidebar swaps its content; on phones it scrolls away with the page.
    const onScroll = () =>
      setPastHero(
        window.matchMedia("(min-width: 1024px)").matches &&
          window.scrollY > window.innerHeight * 0.55,
      );
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-background font-sans text-foreground antialiased lg:grid lg:grid-cols-[minmax(320px,30%)_1fr]">
        <MobileBar />
        <Sidebar pastHero={pastHero} slide={slide} setSlide={setSlide} active={active} />
        <main className="min-w-0 lg:border-l">
          <HeroPanel slide={slide} setSlide={setSlide} />
          <div className="relative z-10 bg-background bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:22px_22px]">
            <Statement />
            <Services onOpen={setOpenService} />
            <Work />
            <Reels videos={videos} onPlay={setPlaying} />
            <InstagramReach />
            <Process />
            <Clients />
            <About />
            <Faq />
            <Contact />
            <Footer events={allEvents(videos)} />
          </div>
        </main>
        <ServiceSheet
          service={openService}
          videos={videos}
          onClose={() => setOpenService(null)}
          onPlay={(v) => {
            setOpenService(null);
            setPlaying(v);
          }}
        />
        <VideoModal v={playing} onClose={() => setPlaying(null)} />
        <a
          href={waLink()}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-foreground py-2 pl-2 pr-5 text-sm font-medium text-background shadow-2xl transition-transform hover:scale-105"
        >
          <span className="relative">
            <Photo
              src={photos.stage}
              alt="Neha"
              className="size-9 rounded-full"
              position="50% 28%"
            />
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-foreground bg-[#25D366]" />
          </span>
          <span className="hidden sm:inline">Ask Neha on WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------ helpers */

/* ------------------------------------------------------------ sidebar */

function MobileBar() {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-background/85 px-5 py-3 backdrop-blur-lg lg:hidden">
      <Logo />
      <a
        href="#contact"
        className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
      >
        Book Neha
      </a>
    </header>
  );
}

function Sidebar({
  pastHero,
  slide,
  setSlide,
  active,
}: {
  pastHero: boolean;
  slide: number;
  setSlide: (n: number) => void;
  active: string;
}) {
  return (
    <aside className="px-5 pb-6 pt-8 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:overflow-y-auto lg:px-8 lg:py-8">
      <div className="hidden lg:block">
        <Logo />
        <p className="mt-1 text-sm text-muted-foreground">Wedding host & anchor</p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!pastHero ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
            className="flex flex-1 flex-col lg:mt-12"
          >
            <BlurFade>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="size-1.5 rounded-full bg-[#25D366]" /> Wedding host &amp; anchor ·
                Jammu
              </p>
            </BlurFade>
            <BlurFade delay={0.1}>
              <h1 className="mt-5 text-[clamp(2.2rem,3.2vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                Weddings and celebrations, <Accent>hosted</Accent> so every guest feels part of it.
              </h1>
            </BlurFade>
            <BlurFade delay={0.2}>
              <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
                Neha is a warm, quick-witted host and anchor for mehendi, haldi, sangeet, receptions
                and corporate stages. Entertainment and event marketing when you need them.
              </p>
            </BlurFade>
            <BlurFade delay={0.3}>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <a href={waLink()} target="_blank" rel="noreferrer">
                  <ShimmerButton
                    background={PINK}
                    shimmerColor="#ffe2a8"
                    className="py-3 pl-2 pr-5 text-sm font-semibold"
                  >
                    <span className="mr-2.5 inline-flex">
                      <Photo
                        src={photos.stage}
                        alt="Neha"
                        className="size-7 rounded-full ring-2 ring-white/60"
                        position="50% 28%"
                      />
                    </span>
                    Check my date
                  </ShimmerButton>
                </a>
                <a
                  href="#work"
                  className="rounded-full px-4 py-3 text-sm font-semibold hover:bg-muted"
                >
                  See the work
                </a>
              </div>
            </BlurFade>

            <BlurFade delay={0.4} className="mt-8 hidden lg:block">
              <Label className="mb-3">Recent celebrations</Label>
              <ul className="space-y-1">
                {slides.slice(1).map((s, i) => {
                  const on = slide === i + 1;
                  return (
                    <li key={s.title}>
                      <button
                        type="button"
                        onClick={() => setSlide(i + 1)}
                        className={cn(
                          "w-full rounded-2xl px-4 py-3 text-left transition-colors",
                          on ? "bg-primary/10" : "hover:bg-muted",
                        )}
                      >
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-medium">{s.title}</span>
                          <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                            {s.tag}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </BlurFade>
          </motion.div>
        ) : (
          <motion.div
            key="nav"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
            className="mt-auto hidden lg:block"
          >
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="block rounded-3xl bg-primary/8 p-4 ring-1 ring-primary/15 transition hover:bg-primary/12"
            >
              <span className="flex items-center gap-3">
                <Photo
                  src={photos.stage}
                  alt="Neha Padwal"
                  className="size-11 rounded-full"
                  position="50% 28%"
                />
                <span>
                  <b className="block text-sm font-semibold">@livingmiedream</b>
                  <span className="text-xs text-muted-foreground">Hosting reels on Instagram</span>
                </span>
              </span>
              <span className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <span className="rounded-2xl bg-background p-3">
                  <b className="block text-base font-semibold">11.5K</b>Instagram followers
                </span>
                <span className="rounded-2xl bg-background p-3">
                  <b className="block text-base font-semibold">8+</b>kinds of occasions
                </span>
              </span>
            </a>
            <nav className="mt-5 space-y-0.5">
              {sections.map(([l, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-colors",
                    active === id
                      ? "bg-primary/10 font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      active === id ? "bg-primary" : "bg-border",
                    )}
                  />
                  {l}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              className="mt-5 block rounded-full bg-foreground py-3 text-center text-sm font-semibold text-background transition hover:bg-primary"
            >
              Book Neha
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}

/* --------------------------------------------------------------- hero */

function HeroPanel({ slide, setSlide }: { slide: number; setSlide: (n: number) => void }) {
  const s = slides[slide] ?? slides[0]!;
  return (
    <section id="top" className="p-3 lg:sticky lg:top-0 lg:h-svh lg:p-4">
      <div className="relative h-[72svh] overflow-hidden rounded-[2rem] bg-linear-to-br from-[oklch(0.93_0.06_350)] via-[oklch(0.95_0.05_60)] to-[oklch(0.9_0.08_70)] lg:h-full">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={s.img}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }}
            className="absolute inset-0"
          >
            <Photo src={s.img} alt={s.title} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-linear-to-t from-foreground/70 via-transparent to-foreground/20" />

        <div className="absolute inset-x-5 top-5 flex gap-1.5">
          {slides.map((x, i) => (
            <button
              key={x.title}
              type="button"
              aria-label={`Show ${x.title}`}
              onClick={() => setSlide(i)}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/35"
            >
              {i === slide && (
                <motion.span
                  key={slide}
                  className="block h-full bg-white"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              )}
              {i < slide && <span className="block h-full bg-white" />}
            </button>
          ))}
        </div>

        <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4 text-background md:inset-x-8 md:bottom-8">
          <div>
            <p className="font-display text-[clamp(2.6rem,6vw,5.5rem)] italic leading-[0.9]">
              Moments people{" "}
              <span className="not-italic">
                <WordRotate
                  words={["remember.", "talk about.", "carry home."]}
                  className="inline-block font-display italic text-marigold"
                />
              </span>
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={s.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 inline-flex items-center gap-3 rounded-full bg-background/90 px-4 py-2 text-sm text-foreground backdrop-blur"
              >
                <b className="font-semibold">{s.title}</b>
                <span className="font-mono text-[11px] text-muted-foreground">{s.tag}</span>
              </motion.p>
            </AnimatePresence>
          </div>
          <a
            href="#statement"
            className="hidden rounded-full border border-white/40 px-4 py-2 font-mono text-xs backdrop-blur md:block"
          >
            Scroll to explore ↓
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- statement */

function Word({
  w,
  range,
  progress,
  accent,
}: {
  w: string;
  range: [number, number];
  progress: MotionValue<number>;
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={cn("mr-[0.24em] inline-block", accent && "text-primary")}
    >
      {w}
    </motion.span>
  );
}

function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const lines = [
    { t: "You have planned this day for months.", a: false },
    { t: "Your guests should feel it from the first announcement.", a: true },
    {
      t: "Neha reads the room, pulls every guest into the moment and keeps the celebration moving,",
      a: false,
    },
    { t: "so you can stay in it.", a: true },
  ];
  const words = lines.flatMap((l) => l.t.split(" ").map((w) => ({ w, a: l.a })));
  return (
    <section id="statement" className="relative z-10 bg-background px-5 py-28 md:px-10 xl:px-16">
      <div
        ref={ref}
        className="max-w-4xl text-[clamp(1.9rem,3.6vw,3.3rem)] font-semibold leading-[1.1] tracking-[-0.035em]"
      >
        {words.map((x, i) => (
          <Word
            key={i}
            w={x.w}
            accent={x.a}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          />
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- services */

function Services({ onOpen }: { onOpen: (s: Service) => void }) {
  const lead = services[0]!;
  const rest = services.slice(1);
  return (
    <Section
      id="services"
      label="Services"
      title={
        <>
          Hosting first. <Accent>Everything else</Accent> around it.
        </>
      }
      intro="Wedding hosting and anchoring is the heart of the work. Tap any card to see the functions, what's included and videos."
      className="bg-background/60"
    >
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        <BlurFade inView className="md:row-span-2">
          <button
            type="button"
            onClick={() => onOpen(lead)}
            className="group relative flex h-full min-h-[440px] w-full text-left flex-col justify-end overflow-hidden rounded-[1.75rem] text-background"
          >
            <Photo
              src={photos.stage}
              alt="Neha hosting a celebration on stage"
              className="absolute! inset-0"
            />
            <div className="absolute inset-0 bg-linear-to-t from-foreground via-foreground/30 to-transparent" />
            <div className="relative p-7">
              <span className="rounded-full bg-marigold px-3 py-1 font-mono text-[11px] uppercase text-marigold-foreground">
                Lead service
              </span>
              <h3 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">{lead.title}</h3>
              <p className="mt-2 max-w-xs text-background/85">{lead.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                Mehendi, Haldi, Sangeet and more{" "}
                <span className="transition-transform group-hover:translate-x-1.5">→</span>
              </span>
            </div>
          </button>
        </BlurFade>
        {rest.map((s, i) => (
          <BlurFade
            inView
            key={s.title}
            delay={0.06 * (i + 1)}
            className={cn(i === rest.length - 1 && "md:col-span-2 2xl:col-span-1")}
          >
            <MagicCard
              gradientColor="oklch(0.78 0.17 65 / 0.18)"
              gradientFrom={PINK}
              gradientTo={GOLD}
              gradientSize={240}
              className="h-full rounded-[1.75rem]"
            >
              <button
                type="button"
                onClick={() => onOpen(s)}
                className="group flex h-full min-h-[200px] w-full flex-col justify-between gap-6 p-6 text-left"
              >
                <span className="flex w-full items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">0{i + 2}</span>
                  <span className="grid size-9 place-items-center rounded-full border transition group-hover:-rotate-45 group-hover:bg-foreground group-hover:text-background">
                    →
                  </span>
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] text-muted-foreground">{s.text}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-primary">
                    See what's included
                  </span>
                </div>
              </button>
            </MagicCard>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------- work */

function Work() {
  return (
    <Section
      id="work"
      label="Selected work"
      title={
        <>
          Moments we've <Accent>brought to life.</Accent>
        </>
      }
      intro="Mehendi mornings, haldi chaos, milestone birthdays and a school picnic. Open any one to watch every video from that function."
    >
      <div className="grid auto-rows-[240px] gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {stories.map((s, i) => (
          <BlurFade
            inView
            key={s.title}
            delay={i * 0.06}
            className={cn(i === 0 && "sm:col-span-2 sm:row-span-2", i === 3 && "2xl:col-span-2")}
          >
            <a
              href={eventHref(s.slug)}
              className="group relative block h-full overflow-hidden rounded-[1.75rem] bg-card"
            >
              <Photo src={s.img} alt={s.title} className="absolute! inset-0" position="50% 25%" />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/85 via-transparent to-transparent" />
              <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-background/90 px-4 py-3 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1">
                <span className="min-w-0">
                  <b className="block truncate font-semibold">{s.title}</b>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {s.tag}
                    {s.place ? ` · ${s.place}` : ""}
                  </span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform group-hover:-rotate-45">
                  →
                </span>
              </span>
            </a>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- reels */

function Reels({ videos, onPlay }: { videos: Video[]; onPlay: (v: Video) => void }) {
  const events = allEvents(videos);
  const nameOf = (slug: string) => events.find((e) => e.slug === slug)?.tag ?? slug;
  return (
    <section id="reels" className="scroll-mt-6 bg-foreground py-24 text-background">
      <div className="grid gap-8 px-5 md:px-10 xl:grid-cols-[1.3fr_1fr] xl:items-end xl:px-16">
        <BlurFade inView>
          <Label className="mb-4 text-background/50">In motion</Label>
          <h2 className="text-[clamp(2.3rem,4.4vw,4rem)] font-semibold leading-[1] tracking-[-0.035em]">
            Watch the room{" "}
            <span className="font-display font-normal italic text-marigold">come alive.</span>
          </h2>
        </BlurFade>
        <BlurFade inView delay={0.1}>
          <p className="text-lg text-background/65">
            The games, the crowd and the unscripted bits. Scroll through, tap to play, or open a
            function to see all of its videos.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {events.map((e) => (
              <a
                key={e.slug}
                href={eventHref(e.slug)}
                className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold transition hover:bg-marigold hover:text-marigold-foreground"
              >
                {e.tag} →
              </a>
            ))}
          </div>
        </BlurFade>
      </div>
      <Carousel dark label="Videos" className="mt-12">
        {videos.map((v, i) => (
          <VideoCard
            key={i}
            v={v}
            onOpen={onPlay}
            eventName={nameOf(v.event)}
            className="w-[200px] text-background sm:w-[230px]"
          />
        ))}
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noreferrer"
          className="flex aspect-[9/16] w-[200px] shrink-0 snap-start flex-col justify-end rounded-[1.5rem] border border-white/20 p-5 transition hover:bg-white/5 sm:w-[230px]"
        >
          <span className="text-2xl font-semibold leading-tight tracking-[-0.03em]">
            More on <span className="font-display font-normal italic text-marigold">Instagram</span>
          </span>
          <span className="mt-2 text-sm text-background/60">{insta.handle} →</span>
        </a>
      </Carousel>
    </section>
  );
}

/* ------------------------------------------------------------ process */

function Process() {
  return (
    <Section
      id="process"
      label="How booking works"
      title={
        <>
          From hello to <Accent>show day.</Accent>
        </>
      }
      intro="Nothing formal, no lengthy brief. Four steps and you're set."
      className="bg-background/60"
    >
      <ProcessTimeline steps={steps} />
    </Section>
  );
}

/* ------------------------------------------------------------ clients */

function Clients() {
  const { items } = useTestimonials(quotes);
  const [main, ...rest] = items;
  return (
    <section id="clients" className="scroll-mt-6 py-24">
      <div className="mb-12 grid gap-5 px-5 md:px-10 xl:grid-cols-[1.5fr_1fr] xl:items-end xl:px-16">
        <BlurFade inView>
          <Label className="mb-4">Client words</Label>
          <h2 className="text-[clamp(2.3rem,4.4vw,4rem)] font-semibold leading-[1] tracking-[-0.035em]">
            What families <Accent>say after.</Accent>
          </h2>
        </BlurFade>
        <BlurFade inView delay={0.1}>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Real notes from hosts and guests. Scroll for more.
          </p>
        </BlurFade>
      </div>
      {main && (
        <BlurFade inView className="px-5 md:px-10 xl:px-16">
          <figure className="relative overflow-hidden rounded-[2rem] bg-primary p-9 text-primary-foreground md:p-12">
            <ShineBorder shineColor={[GOLD, "#fff", GOLD]} borderWidth={2} duration={12} />
            <span
              aria-hidden
              className="absolute -top-10 right-6 font-display text-[14rem] leading-none text-white/15"
            >
              ”
            </span>
            <span className="relative font-mono text-sm tracking-widest text-marigold">★★★★★</span>
            <blockquote className="relative mt-4 max-w-4xl text-[clamp(1.4rem,2.3vw,2.1rem)] font-medium leading-[1.25] tracking-[-0.02em]">
              {main.text}
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-marigold font-display text-xl text-marigold-foreground">
                {main.name[0]}
              </span>
              <span>
                <b className="block font-semibold">{main.name}</b>
                <span className="font-mono text-[11px] uppercase text-primary-foreground/70">
                  {main.event}
                </span>
              </span>
            </figcaption>
          </figure>
        </BlurFade>
      )}
      <Carousel label="More client words" className="mt-8">
        {rest.map((q, i) => (
          <figure
            key={i}
            className="flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] border bg-card p-7 sm:w-[360px]"
          >
            <div>
              <span className="font-mono text-xs tracking-widest text-marigold">★★★★★</span>
              <blockquote className="mt-3 font-display text-2xl leading-snug">
                “{q.text}”
              </blockquote>
            </div>
            <figcaption className="mt-6 flex items-center gap-3 text-sm">
              <span className="grid size-9 place-items-center rounded-full bg-secondary font-semibold">
                {q.name[0]}
              </span>
              <span>
                <b className="block font-semibold">{q.name}</b>
                <span className="text-muted-foreground">{q.event}</span>
              </span>
            </figcaption>
          </figure>
        ))}
        <a
          href={waLink("Hi Neha! I'd like to share a review of my event.")}
          target="_blank"
          rel="noreferrer"
          className="group flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] bg-foreground p-7 text-background sm:w-[360px]"
        >
          <span className="text-2xl font-semibold tracking-[-0.03em]">
            Had Neha at your event?{" "}
            <span className="font-display font-normal italic text-marigold">Leave a review.</span>
          </span>
          <span className="mt-8 grid size-12 place-items-center rounded-full bg-background text-foreground transition-transform group-hover:-rotate-45">
            →
          </span>
        </a>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noreferrer"
          className="group flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] border p-7 sm:w-[360px]"
        >
          <span className="text-2xl font-semibold tracking-[-0.03em]">
            More stories on <Accent>Instagram</Accent>
          </span>
          <span className="mt-8 grid size-12 place-items-center rounded-full bg-foreground text-background transition-transform group-hover:-rotate-45">
            →
          </span>
        </a>
      </Carousel>
    </section>
  );
}

/* -------------------------------------------------------------- about */

function About() {
  return (
    <Section
      id="about"
      label="About"
      title={
        <>
          Behind the <Accent>celebration.</Accent>
        </>
      }
      className="bg-background/60"
    >
      <div className="grid items-center gap-12 2xl:grid-cols-[0.9fr_1.1fr]">
        <BlurFade inView direction="right">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-3 rounded-t-full rounded-b-[2rem] border-2 border-dashed border-marigold" />
            <Photo
              src={photos.stage}
              alt="Neha Padwal, host"
              className="aspect-[4/5] rounded-t-full rounded-b-[2rem]"
            />
            <motion.span
              initial={{ rotate: -14, scale: 0.6, opacity: 0 }}
              whileInView={{ rotate: -8, scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.3 }}
              className="absolute -bottom-5 -right-3 grid size-28 place-items-center rounded-full bg-primary p-3 text-center font-display text-xl leading-tight text-primary-foreground shadow-xl"
            >
              Host &amp; anchor
            </motion.span>
          </div>
        </BlurFade>
        <div>
          <BlurFade inView>
            <p className="text-2xl font-medium leading-snug tracking-[-0.02em]">
              Livingmiedream began with a simple belief: an event is never just a schedule.{" "}
              <Accent>It's a feeling people carry home.</Accent>
            </p>
          </BlurFade>
          <BlurFade inView delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              A small, obsessive team of hosts, creators and storytellers who have spent years
              learning how a room breathes, when to lean in and when to let a moment speak for
              itself. Every celebration is built around the people in it, never a template.
            </p>
          </BlurFade>
          <BlurFade inView delay={0.2}>
            <dl className="mt-8 grid grid-cols-2 gap-3">
              {[
                ["Energy", "Keeps a room alive"],
                ["Connection", "Involves people, not just the stage"],
                ["Creativity", "Built around each event"],
                ["Execution", "Coordinated start to finish"],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl border bg-card p-4">
                  <dt className="font-semibold">{t}</dt>
                  <dd className="text-sm text-muted-foreground">{d}</dd>
                </div>
              ))}
            </dl>
          </BlurFade>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- faq */

function Faq() {
  return (
    <Section
      id="faq"
      label="FAQ"
      title={
        <>
          Good to <Accent>know.</Accent>
        </>
      }
    >
      <BlurFade inView>
        <Accordion type="single" collapsible defaultValue="0" className="max-w-3xl border-t">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={String(i)}>
              <AccordionTrigger className="py-5 text-left text-xl font-medium tracking-[-0.02em] hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </BlurFade>
    </Section>
  );
}

/* ------------------------------------------------------------ contact */

function Contact() {
  const [f, setF] = useState({ name: "", phone: "", type: "Wedding", date: "", note: "" });
  const send = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hi Neha! I'm ${f.name} (${f.phone}). Celebrating: ${f.type}${f.date ? ` on ${f.date}` : ""}. ${f.note}`;
    window.open(waLink(msg), "_blank");
  };
  const field =
    "mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-base text-background placeholder:text-background/40 outline-hidden transition focus:border-marigold focus:bg-white/10";
  return (
    <section id="contact" className="scroll-mt-6 p-3 md:p-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-foreground px-5 py-20 text-background md:px-12">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-32 -top-32 size-[28rem] rounded-full bg-primary/40 blur-[110px]"
          animate={{ x: [0, 80, 0], y: [0, 50, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -right-20 size-[26rem] rounded-full bg-marigold/30 blur-[110px]"
          animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative grid gap-12 2xl:grid-cols-2">
          <div>
            <Label className="mb-4 text-background/50">Let's talk</Label>
            <h2 className="text-[clamp(2.5rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
              Tell Neha what you're{" "}
              <span className="font-display font-normal italic text-marigold">celebrating.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-background/65">
              Your name, a number and a line about the occasion. Everything else can wait.
            </p>
            <dl className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                ["Call", PHONE, `tel:${PHONE.replace(/\s/g, "")}`],
                ["WhatsApp", "Chat now", waLink()],
                ["Email", EMAIL, `mailto:${EMAIL}`],
                ["Instagram", "@livingmiedream", INSTAGRAM],
              ].map(([k, v, h]) => (
                <div key={k}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-background/45">
                    {k}
                  </dt>
                  <dd className="mt-1 break-words text-lg font-medium">
                    <a
                      href={h}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 hover:text-marigold hover:underline"
                    >
                      {v}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <form
            onSubmit={send}
            className="relative grid gap-5 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
          >
            <BorderBeam size={120} duration={10} colorFrom={GOLD} colorTo={PINK} />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm text-background/70">
                Your name *
                <input
                  required
                  value={f.name}
                  onChange={(e) => setF({ ...f, name: e.target.value })}
                  className={field}
                />
              </label>
              <label className="text-sm text-background/70">
                Phone *
                <input
                  required
                  type="tel"
                  value={f.phone}
                  onChange={(e) => setF({ ...f, phone: e.target.value })}
                  className={field}
                />
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm text-background/70">
                Occasion
                <select
                  value={f.type}
                  onChange={(e) => setF({ ...f, type: e.target.value })}
                  className={cn(field, "[&>option]:text-foreground")}
                >
                  {[
                    "Wedding",
                    "Mehendi / Haldi",
                    "Sangeet",
                    "Engagement",
                    "Birthday",
                    "Corporate event",
                    "Other",
                  ].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm text-background/70">
                Date
                <input
                  type="date"
                  value={f.date}
                  onChange={(e) => setF({ ...f, date: e.target.value })}
                  className={cn(field, "[color-scheme:dark]")}
                />
              </label>
            </div>
            <label className="text-sm text-background/70">
              A line about your plans
              <textarea
                rows={3}
                value={f.note}
                onChange={(e) => setF({ ...f, note: e.target.value })}
                className={field}
              />
            </label>
            <ShimmerButton
              type="submit"
              background={PINK}
              shimmerColor="#ffe2a8"
              className="w-full py-4 text-base font-semibold"
            >
              Send on WhatsApp
            </ShimmerButton>
            <p className="text-center text-sm text-background/50">
              Opens WhatsApp with your message ready. No obligation.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- instagram */

function InstagramReach() {
  const grid = [stories[1]!, stories[0]!, stories[2]!, stories[3]!, stories[4]!, stories[0]!];
  return (
    <section id="instagram" className="scroll-mt-6 p-3 md:p-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-[oklch(0.55_0.24_355)] via-[oklch(0.62_0.22_20)] to-[oklch(0.75_0.17_65)] p-6 text-white md:p-10 xl:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-white/15 blur-3xl"
        />
        <div className="relative grid items-center gap-10 xl:grid-cols-[1fr_1fr]">
          <div>
            <BlurFade inView>
              <a
                href={insta.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-white/15 py-1.5 pl-1.5 pr-4 backdrop-blur-md transition hover:bg-white/25"
              >
                <span className="rounded-full bg-linear-to-tr from-marigold via-primary to-[oklch(0.5_0.2_300)] p-[2px]">
                  <Photo
                    src={photos.stage}
                    alt="Neha Padwal"
                    className="size-9 rounded-full ring-2 ring-white"
                    position="50% 28%"
                  />
                </span>
                <span className="text-sm font-semibold">{insta.handle}</span>
              </a>
            </BlurFade>
            <BlurFade inView delay={0.1}>
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-white/70">
                Instagram community
              </p>
              <p className="mt-2 flex items-baseline text-[clamp(4.5rem,11vw,9rem)] font-semibold leading-[0.85] tracking-[-0.05em]">
                <NumberTicker
                  value={insta.followers / 1000}
                  decimalPlaces={1}
                  className="text-white tabular-nums"
                />
                <span>K</span>
              </p>
              <p className="mt-3 text-xl font-medium">people follow Neha's hosting on Instagram.</p>
              <p className="mt-3 max-w-md text-white/75">
                The games, the crowd and the unscripted bits from real celebrations. Couples see
                exactly how she runs a stage before they ever call.
              </p>
            </BlurFade>
            <BlurFade inView delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={insta.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-6 py-3 font-semibold text-foreground transition hover:scale-[1.03]"
                >
                  Follow {insta.handle}
                </a>
                <a
                  href={YOUTUBE}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10"
                >
                  Watch on YouTube
                </a>
              </div>
            </BlurFade>
          </div>
          <div className="grid grid-cols-3 gap-2 md:gap-3">
            {grid.map((s, i) => (
              <motion.a
                key={i}
                href={insta.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.85, rotate: i % 2 ? 3 : -3 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 160, damping: 18, delay: i * 0.06 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/20"
              >
                <Photo src={s.img} alt={s.title} className="absolute! inset-0" position="50% 25%" />
                <span className="absolute inset-0 grid place-items-center bg-black/0 text-sm font-semibold opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                  View on Instagram
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
