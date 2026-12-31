import SingleRecordEditor from "@/components/admin/SingleRecordEditor";
import { FieldSpec } from "@/components/admin/ContentFields";

const header: FieldSpec[] = [
  {
    name: "mantraText",
    label: "Mantra strip",
    type: "textarea",
    help: "The scrolling line across the very top of every page.",
    required: true,
  },
  {
    name: "organisationName",
    label: "Organisation name",
    type: "text",
    help: "Shown beside the logo in the header.",
    required: true,
  },
  { name: "darshanLabel", label: "Darshan label", type: "text", placeholder: "Today's Darshan" },
  { name: "darshanTiming", label: "Darshan timing", type: "text", placeholder: "5:00 AM - 9:00 PM" },
  { name: "searchPlaceholder", label: "Search box placeholder", type: "text" },
];

const actions: FieldSpec[] = [
  { name: "donateText", label: "Donate button text", type: "text", required: true },
  { name: "donateLink", label: "Donate button link", type: "text", required: true },
  { name: "visitUsLink", label: "\"Visit us\" link", type: "text" },
  { name: "liveDarshanLink", label: "\"Live darshan\" link", type: "text" },
  { name: "getUpdatesLink", label: "\"Get updates\" link", type: "text" },
];

const footer: FieldSpec[] = [
  { name: "newsletterTitle", label: "Newsletter title", type: "text" },
  { name: "newsletterSubtitle", label: "Newsletter subtitle", type: "textarea" },
  {
    name: "copyrightText",
    label: "Copyright line",
    type: "text",
    help: "The year is added automatically in front of this text.",
  },
];

const SiteSettingsPage = () => (
  <SingleRecordEditor
    title="Site Settings"
    description="Text that appears in the header, the footer and the main call-to-action buttons across the whole site."
    readEndpoint="/api/site-settings"
    writeEndpoint="/api/admin/site-settings"
    previewHref="/"
    groups={[
      {
        heading: "Header",
        description: "The mantra strip, branding and darshan timings at the top of every page.",
        fields: header,
      },
      {
        heading: "Buttons and links",
        description: "Where the main action buttons in the header and hero point.",
        fields: actions,
      },
      {
        heading: "Newsletter and footer",
        fields: footer,
      },
    ]}
  />
);

export default SiteSettingsPage;
