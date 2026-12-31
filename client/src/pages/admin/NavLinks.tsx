import ResourceManager from "@/components/admin/ResourceManager";
import { FieldSpec } from "@/components/admin/ContentFields";

const fields: FieldSpec[] = [
  { name: "label", label: "Label", type: "text", required: true, inTable: true },
  { name: "link", label: "Link", type: "text", required: true, inTable: true, placeholder: "/events" },
  {
    name: "parentLabel",
    label: "Nested under",
    type: "text",
    inTable: true,
    help: "Leave empty for a top-level item. To nest this under another item, type that item's label exactly.",
  },
  { name: "order", label: "Display order", type: "number", help: "Lower numbers appear first." },
  { name: "isActive", label: "Visible on site", type: "switch" },
];

const NavLinksPage = () => (
  <ResourceManager
    title="Navigation Menu"
    description="The main menu in the header, used by both the desktop pills and the mobile drawer."
    endpoint="/api/admin/nav-links"
    publicEndpoint="/api/nav-links"
    fields={fields}
    noun="menu item"
    previewHref="/"
  />
);

export default NavLinksPage;
