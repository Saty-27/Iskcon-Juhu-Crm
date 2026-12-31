import ResourceManager from "@/components/admin/ResourceManager";
import { FieldSpec } from "@/components/admin/ContentFields";

const fields: FieldSpec[] = [
  {
    name: "imageUrl",
    label: "Photograph",
    type: "image",
    required: true,
    inTable: true,
    ratio: "1.55 / 1",
    help: "Landscape photo, shown at roughly 1.55:1. Around 1600px wide keeps it sharp on high-density screens.",
  },
  { name: "title", label: "Title", type: "text", required: true, inTable: true },
  {
    name: "imageAlt",
    label: "Image description",
    type: "text",
    help: "Describes the photo for screen readers and when the image fails to load.",
  },
  { name: "link", label: "Link", type: "text", required: true, inTable: true, placeholder: "/events" },
  { name: "order", label: "Display order", type: "number", help: "Lower numbers appear first." },
  { name: "isActive", label: "Visible on site", type: "switch" },
];

const ExploreCardsPage = () => (
  <ResourceManager
    title="Explore Devotion Cards"
    description="The photographic cards in the Explore Devotion grid. Three fit per row on desktop, so multiples of three look tidiest."
    endpoint="/api/admin/explore-cards"
    publicEndpoint="/api/explore-cards"
    fields={fields}
    noun="explore card"
    previewHref="/"
  />
);

export default ExploreCardsPage;
