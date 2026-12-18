import { createFileRoute, notFound } from "@tanstack/react-router";

import { EventDetail } from "@/components/event-detail";
import { getFoundationEvent } from "@/lib/events";
import { getRequestOrigin } from "@/lib/origin.functions";

export const Route = createFileRoute("/events/$slug")({
  loader: async ({ params }) => {
    const event = getFoundationEvent(params.slug);
    if (!event) throw notFound();
    return { event, origin: await getRequestOrigin() };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Event unavailable | F&N Foundation" },
          { name: "description", content: "This F&N Foundation event could not be found." },
          { property: "og:title", content: "Event unavailable | F&N Foundation" },
          { property: "og:description", content: "This F&N Foundation event could not be found." },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      meta: [
        { title: `${loaderData.event.title} | F&N Foundation` },
        { name: "description", content: loaderData.event.description },
        { property: "og:title", content: `${loaderData.event.title} | F&N Foundation` },
        { property: "og:description", content: loaderData.event.description },
        { property: "og:type", content: "article" },
        { property: "og:image", content: `${loaderData.origin}${loaderData.event.coverImage}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: `${loaderData.origin}${loaderData.event.coverImage}` },
      ],
    };
  },
  component: EventPage,
});

function EventPage() {
  const { event } = Route.useLoaderData();
  return <EventDetail event={event} />;
}