import { createFileRoute } from "@tanstack/react-router";
import { EventPage } from "@/components/site/EventPage";
import { stories } from "@/lib/content";

export const Route = createFileRoute("/events/$slug")({
  head: ({ params }) => {
    const ev = stories.find((s) => s.slug === params.slug);
    const name = ev ? `${ev.tag}: ${ev.title}` : "Celebrations";
    return {
      meta: [
        { title: `${name} · Neha Padwal, Wedding Host` },
        {
          name: "description",
          content: `Videos from ${name}, hosted by Neha Padwal (Livingmiedream), Jammu.`,
        },
      ],
    };
  },
  component: EventRoute,
});

function EventRoute() {
  const { slug } = Route.useParams();
  return <EventPage slug={slug} />;
}
