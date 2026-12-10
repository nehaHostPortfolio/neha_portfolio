import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

import {
  CtaCard,
  Marquee,
  PackageCard,
  ProcessTimeline,
  QuoteBig,
  QuoteChat,
  ReelCard,
  ServiceAccordionRows,
  ServiceBento,
  ServiceSpotlight,
  StoryPolaroid,
  StoryScrollStrip,
  StoryTilt,
} from "@/components/site/cards";
import { INSTAGRAM, YOUTUBE, photos, quotes, services, steps, stories } from "@/lib/content";

export const Route = createFileRoute("/cards")({
  head: () => ({
    meta: [{ title: "Card options · Livingmiedream" }, { name: "robots", content: "noindex" }],
  }),
  component: CardsPage,
});

function Block({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-5xl">{title}</h2>
        <p className="max-w-md text-muted-foreground">{note}</p>
      </div>
      {children}
    </section>
  );
}

function Option({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-16">
      <p className="mb-5 inline-block rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background">
        {label}
      </p>
      {children}
    </div>
  );
}

const packages = [
  {
    name: "Ceremony",
    text: "One function, hosted end to end.",
    items: [
      "Mehendi, haldi or engagement",
      "Games planned around the family",
      "Script and cue sheet",
    ],
  },
  {
    name: "Wedding weekend",
    text: "Every function, one familiar voice.",
    items: [
      "Mehendi, haldi, sangeet and reception",
      "Couple and family entries",
      "Run-of-show with your planner",
      "Guest games and moments",
    ],
    featured: true,
  },
  {
    name: "Corporate",
    text: "Launches, conferences and parties.",
    items: ["Stage hosting and announcements", "Audience engagement", "Brand-friendly script"],
  },
];

function CardsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8">
        <h1 className="font-display text-7xl leading-none">Card options</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Pick a style per section. Each option is a component in{" "}
          <code>src/components/site/cards.tsx</code>. Package names and contents are sample text.
        </p>
        <nav className="mt-8 flex flex-wrap gap-2 text-sm">
          {["services", "work", "reels", "quotes", "packages", "process", "cta"].map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="rounded-full border px-4 py-2 capitalize hover:bg-foreground hover:text-background"
            >
              {s}
            </a>
          ))}
        </nav>

        <Block
          id="services"
          title="Service cards"
          note="Hover each one: spotlight glow, bento photo tile, or expanding rows."
        >
          <Option label="A · Spotlight cards">
            <div className="grid gap-4 md:grid-cols-3">
              {services.map((s, i) => (
                <ServiceSpotlight key={s.title} s={s} i={i} />
              ))}
            </div>
          </Option>
          <Option label="B · Bento grid">
            <ServiceBento items={services} photo={photos.stage} />
          </Option>
          <Option label="C · Expanding rows">
            <ServiceAccordionRows items={services} />
          </Option>
        </Block>

        <Block
          id="work"
          title="Event cards"
          note="3D tilt toward the cursor, instant-print polaroids, or a strip that drifts as you scroll."
        >
          <Option label="A · 3D tilt">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {stories.map((s, i) => (
                <StoryTilt key={s.title} s={s} i={i} />
              ))}
            </div>
          </Option>
          <Option label="B · Polaroids">
            <div className="grid grid-cols-2 gap-8 px-2 md:grid-cols-5">
              {stories.map((s, i) => (
                <StoryPolaroid key={s.title} s={s} i={i} />
              ))}
            </div>
          </Option>
          <Option label="C · Scroll strip">
            <StoryScrollStrip items={stories} />
          </Option>
        </Block>

        <Block
          id="reels"
          title="Reel cards"
          note="Phone-shaped cards with a pulsing play button, linking to Instagram and YouTube."
        >
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {stories.slice(0, 4).map((s, i) => (
              <ReelCard key={s.title} s={s} href={i % 2 ? YOUTUBE : INSTAGRAM} i={i} />
            ))}
          </div>
        </Block>

        <Block
          id="quotes"
          title="Testimonial cards"
          note="A big quote card, or chat bubbles that pop in."
        >
          <Option label="A · Big quote">
            <QuoteBig {...quotes[0]!} />
          </Option>
          <Option label="B · Chat bubbles">
            <div className="grid gap-4">
              {quotes.map((q, i) => (
                <QuoteChat key={q.name} {...q} i={i} />
              ))}
            </div>
          </Option>
        </Block>

        <Block
          id="packages"
          title="Package cards"
          note="Featured card has an animated gradient border. Sample text: confirm Neha's real packages."
        >
          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((p, i) => (
              <PackageCard key={p.name} {...p} i={i} />
            ))}
          </div>
        </Block>

        <Block id="process" title="Process timeline" note="The line fills as you scroll.">
          <ProcessTimeline steps={steps} />
        </Block>

        <Block
          id="cta"
          title="Marquee and CTA"
          note="Occasion ticker and a closing call to action with drifting light."
        >
          <div className="-mx-5 mb-12 md:-mx-8">
            <Marquee />
          </div>
          <CtaCard />
        </Block>
      </main>
    </MotionConfig>
  );
}
