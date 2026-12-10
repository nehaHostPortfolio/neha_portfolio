import type { ReactNode } from "react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { EMAIL, INSTAGRAM, PHONE, YOUTUBE, occasions, waLink } from "@/lib/content";
import { eventHref, homeHref, type EventInfo } from "@/lib/videos";
import { insta } from "@/lib/content";
import { cn } from "@/lib/utils";

export const PINK = "oklch(0.6 0.25 355)";
export const GOLD = "oklch(0.78 0.17 65)";

export const sections = [
  ["Services", "services"],
  ["Work", "work"],
  ["Reels", "reels"],
  ["Instagram", "instagram"],
  ["How it works", "process"],
  ["Clients", "clients"],
  ["About", "about"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
] as const;

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Sans headline with serif-italic accent words, the type pairing used across the site. */
export function Accent({ children }: { children: ReactNode }) {
  return (
    <span className="font-display font-normal italic tracking-normal text-primary">{children}</span>
  );
}

export function Section({
  id,
  label,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-6 px-5 py-24 md:px-10 xl:px-16", className)}>
      <div className="mb-12 grid gap-5 xl:grid-cols-[1.5fr_1fr] xl:items-end">
        <BlurFade inView>
          <Label className="mb-4">{label}</Label>
          <h2 className="text-[clamp(2.3rem,4.4vw,4rem)] font-semibold leading-[1] tracking-[-0.035em]">
            {title}
          </h2>
        </BlurFade>
        {intro && (
          <BlurFade inView delay={0.1}>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">{intro}</p>
          </BlurFade>
        )}
      </div>
      {children}
    </section>
  );
}

export function Logo({ href = homeHref() }: { href?: string }) {
  return (
    <a href={href} className="flex items-baseline gap-1.5 text-xl">
      <span className="font-display">Neha</span>
      <span className="font-semibold tracking-tight">Padwal</span>
      <span className="size-2 translate-y-[-2px] rounded-full bg-primary" />
    </a>
  );
}

const ext = { target: "_blank", rel: "noreferrer" } as const;
const link = "text-muted-foreground transition-colors hover:text-primary";

function FootCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <Label className="mb-4">{title}</Label>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

export function Footer({ events }: { events: EventInfo[] }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-background">
      {/* closing call to action */}
      <div className="mx-3 mb-3 grid gap-6 overflow-hidden rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground md:mx-4 md:grid-cols-[1fr_auto] md:items-center md:px-10 xl:px-14">
        <p className="text-[clamp(1.8rem,3.4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Planning something worth{" "}
          <span className="font-display font-normal italic text-marigold">remembering?</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href={waLink()}
            {...ext}
            className="rounded-full bg-background px-6 py-3 font-semibold text-foreground transition hover:scale-[1.03]"
          >
            WhatsApp Neha
          </a>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10"
          >
            Call {PHONE}
          </a>
        </div>
      </div>

      <div className="grid gap-10 px-5 pb-12 pt-14 sm:grid-cols-2 md:px-10 xl:grid-cols-[1.2fr_0.8fr_1fr_1.4fr] xl:px-16">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-muted-foreground">
            Wedding host and anchor in Jammu. Mehendi, haldi, sangeet, receptions and every
            celebration in between.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              ["Instagram", INSTAGRAM],
              ["YouTube", YOUTUBE],
              ["WhatsApp", waLink()],
            ].map(([l, h]) => (
              <a
                key={l}
                href={h}
                {...ext}
                className="rounded-full border px-4 py-2 text-sm font-medium transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        <FootCol title="Explore">
          {sections.map(([l, id]) => (
            <li key={id}>
              <a href={homeHref(id)} className={link}>
                {l}
              </a>
            </li>
          ))}
        </FootCol>

        <FootCol title="Functions">
          {events.map((e) => (
            <li key={e.slug}>
              <a href={eventHref(e.slug)} className={link}>
                {e.tag}
              </a>
            </li>
          ))}
        </FootCol>

        <FootCol title="Contact">
          <li>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={link}>
              {PHONE}
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`} className={link}>
              {EMAIL.split("@")[0]}
              <wbr />@{EMAIL.split("@")[1]}
            </a>
          </li>
          <li>
            <a href={waLink()} {...ext} className={link}>
              WhatsApp chat
            </a>
          </li>
          <li>
            <a href={INSTAGRAM} {...ext} className={link}>
              Instagram {insta.handle}
            </a>
          </li>
          <li>
            <a href={YOUTUBE} {...ext} className={link}>
              YouTube channel
            </a>
          </li>
        </FootCol>
      </div>

      <div className="border-t px-5 py-6 md:px-10 xl:px-16">
        <div className="flex flex-wrap gap-2">
          {occasions.map((o) => (
            <a
              key={o}
              href={waLink(
                `Hi Neha! I'm planning a ${o.toLowerCase()} and would love to check your availability.`,
              )}
              {...ext}
              className="rounded-full border px-4 py-1.5 text-sm text-muted-foreground transition hover:border-primary hover:text-primary"
            >
              {o}
            </a>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <span>© {year} Neha Padwal · Livingmiedream · Jammu</span>
          <a href={homeHref()} className="hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
