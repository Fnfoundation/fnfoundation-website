import { createFileRoute } from "@tanstack/react-router";

import { FoundationSite, communityAidVolunteers } from "@/components/foundation-site";
import { getRequestOrigin } from "@/lib/origin.functions";

export const Route = createFileRoute("/")({
  loader: () => getRequestOrigin(),
  head: ({ loaderData }) => ({
    meta: [
      { title: "F&N Foundation | Charity begins in the heart" },
      { name: "description", content: "F&N Foundation is a South African non-profit promoting dignity, empowerment and education in underprivileged communities." },
      { property: "og:title", content: "F&N Foundation | Charity begins in the heart" },
      { property: "og:description", content: "Promoting dignity, empowerment and education in underprivileged communities through community outreach." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${loaderData}${communityAidVolunteers.url}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${loaderData}${communityAidVolunteers.url}` },
    ],
  }),
  component: Index,
});

function Index() {
  return <FoundationSite />;
}
