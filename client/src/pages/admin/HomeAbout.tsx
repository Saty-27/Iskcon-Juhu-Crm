import SingleRecordEditor from "@/components/admin/SingleRecordEditor";
import { FieldSpec } from "@/components/admin/ContentFields";

const copy: FieldSpec[] = [
  { name: "eyebrow", label: "Eyebrow", type: "text", placeholder: "About ISKCON Juhu" },
  { name: "title", label: "Heading", type: "text", required: true },
  {
    name: "description",
    label: "Paragraph",
    type: "textarea",
    help: "Keep this to roughly 45 words so it sits beside the temple arch without crowding it.",
  },
  { name: "buttonText", label: "Button text", type: "text", placeholder: "Know More" },
  { name: "buttonLink", label: "Button link", type: "text", placeholder: "/about" },
];

const image: FieldSpec[] = [
  {
    name: "imageUrl",
    label: "Temple photograph",
    type: "image",
    ratio: "300 / 250",
    help: "Shown inside the arched frame. A landscape photo of the temple works best.",
  },
  {
    name: "imageAlt",
    label: "Image description",
    type: "text",
    help: "Describes the photo for screen readers and when the image fails to load.",
  },
];

const HomeAboutPage = () => (
  <SingleRecordEditor
    title="About Section"
    description="The band directly beneath the hero, with the temple arch on one side and the heading, paragraph and button on the other."
    readEndpoint="/api/home-about"
    writeEndpoint="/api/admin/home-about"
    previewHref="/"
    groups={[
      { heading: "Text", fields: copy },
      { heading: "Arch image", fields: image },
    ]}
  />
);

export default HomeAboutPage;
