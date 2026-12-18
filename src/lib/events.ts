import essentialsDrive from "@/assets/essentials-drive.jpg";
import soupCommunity from "@/assets/soup-drive-community.jpg";
import soupTeam from "@/assets/soup-drive-team.jpg";

export type FoundationEvent = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
};

export const foundationEvents: FoundationEvent[] = [
  {
    slug: "sanitary-pads-clothes-drive-2026",
    title: "Sanitary Pads & Clothes Drive",
    date: "2026-09-26",
    dateLabel: "26 September 2026",
    description:
      "The foundation collected sanitary pads and clothes from generous donors and distributed them to people in the community.",
    coverImage: essentialsDrive,
    coverAlt: "Community members with donated clothes and sanitary essentials",
    gallery: [
      { src: essentialsDrive, alt: "Donated clothes and sanitary essentials collected for the community" },
    ],
  },
  {
    slug: "soup-drive-2025",
    title: "Soup Drive",
    date: "2025-06-07",
    dateLabel: "7 June 2025",
    description:
      "The foundation cooked food and distributed it to the homeless in the community.",
    coverImage: soupCommunity,
    coverAlt: "Foundation volunteers serving food at the Soup Drive",
    gallery: [
      { src: soupCommunity, alt: "Volunteers serving food at the Soup Drive" },
      { src: soupTeam, alt: "The foundation team preparing and sharing meals" },
    ],
  },
];

export function getFoundationEvent(slug: string) {
  return foundationEvents.find((event) => event.slug === slug);
}