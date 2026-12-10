import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Photo } from "@/components/site/cards";
import { Accent, Footer, Label, Logo } from "@/components/site/chrome";
import { Carousel, VideoCard, VideoModal } from "@/components/site/media";
import { waLink } from "@/lib/content";
import { allEvents, eventHref, homeHref, useVideos, type Video } from "@/lib/videos";

export function EventPage({ slug }: { slug: string }) {
  const { videos, live } = useVideos();
  const events = allEvents(videos);
  const ev = events.find((e) => e.slug === slug);
  const list = videos.filter((v) => v.event === slug);
  const others = events.filter((e) => e.slug !== slug);
  const [open, setOpen] = useState<Video | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-background font-sans text-foreground antialiased">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b bg-background/85 px-5 py-3 backdrop-blur-lg md:px-10 xl:px-16">
          <Logo />
          <nav className="flex items-center gap-1 text-sm sm:gap-2">
            <a
              href={homeHref("work")}
              className="whitespace-nowrap rounded-full px-3 py-2 font-medium hover:bg-muted sm:px-4"
            >
              ← All work
            </a>
            <a
              href={waLink(
                `Hi Neha! I saw your ${ev?.tag ?? "event"} videos and want to check your availability.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap rounded-full bg-primary px-3 py-2 sm:px-4 font-semibold text-primary-foreground"
            >
              Book Neha
            </a>
          </nav>
        </header>

        {!ev ? (
          <section className="px-5 py-32 text-center">
            <h1 className="text-4xl font-semibold">This event isn't here yet.</h1>
            <a href={homeHref("work")} className="mt-6 inline-block text-primary underline">
              See all celebrations
            </a>
          </section>
        ) : (
          <>
            <section className="p-3 md:p-4">
              <div className="relative grid min-h-[60svh] overflow-hidden rounded-[2rem] bg-foreground text-background">
                <motion.div
                  className="absolute inset-0 md:left-[42%]"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Photo src={ev.img} alt={ev.title} className="h-full w-full" position="50% 25%" />
                </motion.div>
                <div className="absolute inset-0 bg-linear-to-t from-foreground via-foreground/40 to-transparent md:bg-linear-to-r md:from-foreground md:from-40% md:via-foreground/40 md:via-55%" />
                <div className="relative self-end p-6 md:p-10 xl:p-14">
                  <BlurFade>
                    <Label className="text-white/70">{ev.tag}</Label>
                    <h1 className="mt-3 text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                      {ev.custom ? ev.tag : ev.title}
                    </h1>
                    <p className="mt-4 text-lg text-white/80">
                      {ev.place ? `${ev.place} · ` : ""}
                      {list.length} {list.length === 1 ? "video" : "videos"}
                    </p>
                  </BlurFade>
                </div>
              </div>
            </section>

            <section className="px-5 py-16 md:px-10 xl:px-16">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-none tracking-[-0.035em]">
                  Moments from the <Accent>{ev.tag.toLowerCase()}.</Accent>
                </h2>
                {!live && (
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Sample videos linking to her channels. Real ones appear here as soon as Neha
                    adds them to the Google Sheet.
                  </p>
                )}
              </div>
              {list.length ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                  {list.map((v, i) => (
                    <BlurFade key={v.url + i} inView delay={i * 0.05}>
                      <VideoCard v={v} onOpen={setOpen} />
                    </BlurFade>
                  ))}
                </div>
              ) : (
                <p className="rounded-3xl border border-dashed p-10 text-center text-muted-foreground">
                  Videos from this function are coming soon.
                </p>
              )}
            </section>

            <section className="bg-foreground py-16 text-background">
              <div className="mb-2 px-5 md:px-10 xl:px-16">
                <Label className="text-white/50">More celebrations</Label>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
                  Other functions Neha has hosted
                </h2>
              </div>
              <Carousel dark label="Other functions">
                {others.map((o) => (
                  <a
                    key={o.slug}
                    href={eventHref(o.slug)}
                    className="group w-[240px] shrink-0 snap-start"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                      <Photo
                        src={o.img}
                        alt={o.title}
                        className="absolute! inset-0"
                        position="50% 25%"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/75 to-transparent" />
                      <div className="absolute inset-x-4 bottom-4">
                        <p className="font-mono text-[10px] uppercase text-marigold">{o.tag}</p>
                        <p className="text-lg font-semibold leading-tight">
                          {o.custom ? o.tag : o.title}
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
              </Carousel>
            </section>
          </>
        )}
        <div className="pt-8">
          <Footer events={events} />
        </div>
        <VideoModal v={open} onClose={() => setOpen(null)} />
      </div>
    </MotionConfig>
  );
}
