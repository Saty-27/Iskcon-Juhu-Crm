import ResourceManager from "@/components/admin/ResourceManager";
import { FieldSpec } from "@/components/admin/ContentFields";

const fields: FieldSpec[] = [
  {
    name: "group",
    label: "Column",
    type: "select",
    required: true,
    inTable: true,
    defaultValue: "quick",
    options: [
      { value: "quick", label: "Quick Links" },
      { value: "resources", label: "Resources" },
    ],
    help: "Which of the two footer columns this link belongs to.",
  },
  { name: "label", label: "Label", type: "text", required: true, inTable: true },
  { name: "link", label: "Link", type: "text", required: true, inTable: true, placeholder: "/contact" },
  { name: "order", label: "Display order", type: "number", help: "Lower numbers appear first within the column." },
  { name: "isActive", label: "Visible on site", type: "switch" },
];

const FooterLinksPage = () => (
  <ResourceManager
    title="Footer Links"
    description="The two columns of links in the footer."
    endpoint="/api/admin/footer-links"
    publicEndpoint="/api/footer-links"
    fields={fields}
    noun="footer link"
    previewHref="/"
  />
);

export default FooterLinksPage;
