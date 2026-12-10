import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Photo } from "@/components/site/cards";
import { Label } from "@/components/site/chrome";
import { VideoCard } from "@/components/site/media";
import { photos, serviceDetails, stories, waLink, type Service } from "@/lib/content";
import { eventHref, type Video } from "@/lib/videos";

/** Side panel that opens from a service card: what's included, each function, and videos. */
export function ServiceSheet({
  service,
  videos,
  onClose,
  onPlay,
}: {
  service: Service | null;
  videos: Video[];
  onClose: () => void;
  onPlay: (v: Video) => void;
}) {
  const d = service ? serviceDetails[service.title] : undefined;
  const related = d ? videos.filter((v) => d.events.includes(v.event)).slice(0, 6) : [];
  const cover = d?.events[0] ? stories.find((s) => s.slug === d.events[0])?.img : photos.stage;
  return (
    <Sheet open={!!service} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto border-l-0 p-0 sm:max-w-xl"
        aria-describedby={undefined}
      >
        {service && d && (
          <div className="pb-10">
            <div className="relative h-56 overflow-hidden">
              <Photo
                src={cover ?? photos.stage}
                alt={service.title}
                className="absolute! inset-0"
                position="50% 40%"
              />
              <div className="absolute inset-0 bg-linear-to-t from-foreground via-foreground/30 to-transparent" />
              <div className="absolute inset-x-6 bottom-5 text-background">
                <Label className="mb-2 text-background/70">Service</Label>
                <SheetTitle className="text-4xl font-semibold tracking-[-0.03em] text-background">
                  {service.title}
                </SheetTitle>
              </div>
            </div>
            <div className="space-y-9 px-6 pt-6">
              <SheetDescription className="text-lg leading-relaxed text-foreground/80">
                {d.intro}
              </SheetDescription>

              <div>
                <Label className="mb-3">Functions</Label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {d.functions.map((f) => {
                    const inner = (
                      <>
                        <span className="flex items-center justify-between gap-2">
                          <b className="font-semibold">{f.name}</b>
                          {f.event && (
                            <span className="font-mono text-[10px] uppercase text-primary">
                              Videos →
                            </span>
                          )}
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">{f.text}</span>
                      </>
                    );
                    return f.event ? (
                      <a
                        key={f.name}
                        href={eventHref(f.event)}
                        onClick={onClose}
                        className="rounded-2xl border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lg"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div key={f.name} className="rounded-2xl border bg-card p-4">
                        {inner}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <Label className="mb-3">What's included</Label>
                <ul className="space-y-2">
                  {d.includes.map((x) => (
                    <li key={x} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              {related.length > 0 && (
                <div>
                  <Label className="mb-3">From recent events</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {related.map((v, i) => (
                      <VideoCard key={i} v={v} onOpen={onPlay} />
                    ))}
                  </div>
                </div>
              )}

              <a
                href={waLink(`Hi Neha! I'd like to ask about ${service.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground transition hover:scale-[1.01]"
              >
                Ask about {service.title} <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
