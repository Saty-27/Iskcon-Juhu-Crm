import ResourceManager from "@/components/admin/ResourceManager";
import { FieldSpec } from "@/components/admin/ContentFields";

const fields: FieldSpec[] = [
  { name: "label", label: "Label", type: "text", required: true, inTable: true },
  {
    name: "sublabel",
    label: "Sub-label",
    type: "text",
    inTable: true,
    help: "The smaller line under the label. Leave empty for a single-line tile.",
  },
  {
    name: "icon",
    label: "Icon",
    type: "icon",
    inTable: true,
    placeholder: "ri-calendar-line",
    help: "A Remix Icon class name. Browse them at remixicon.com and paste the class, e.g. ri-sun-line.",
  },
  { name: "link", label: "Link", type: "text", required: true, inTable: true, placeholder: "/events" },
  { name: "order", label: "Display order", type: "number", help: "Lower numbers appear first." },
  { name: "isActive", label: "Visible on site", type: "switch" },
];

const QuickLinksPage = () => (
  <ResourceManager
    title="Hero Quick Links"
    description="The row of shortcut tiles that sits across the bottom of the hero banner."
    endpoint="/api/admin/quick-links"
    publicEndpoint="/api/quick-links"
    fields={fields}
    noun="quick link"
    previewHref="/"
  />
);

export default QuickLinksPage;
