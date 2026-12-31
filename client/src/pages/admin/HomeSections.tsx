import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/components/admin/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { FieldGrid, FieldSpec, RecordValues } from "@/components/admin/ContentFields";

interface HomeSection {
  id: number;
  key: string;
  eyebrow: string | null;
  title: string;
  subtitle: string | null;
  ctaText: string | null;
  ctaLink: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
  isActive: boolean;
  order: number;
}

/** Friendly names for the section keys the homepage looks up. */
const SECTION_LABELS: Record<string, { name: string; where: string }> = {
  programs: { name: "Upcoming Spiritual Programs", where: "The heading above the programs carousel." },
  explore: { name: "Explore Devotion", where: "The heading above the photo card grid." },
  media: { name: "Media & Updates", where: "The heading above the video and blog band." },
  quote: { name: "Spiritual Quote", where: "The heading on the quote banner." },
  updates: { name: "Latest Updates", where: "The heading above the latest posts." },
  gita_promo: { name: "Bhagavad Gita Online", where: "The Gita promotion band." },
};

const FIELDS: FieldSpec[] = [
  { name: "eyebrow", label: "Eyebrow", type: "text", help: "The small line above the heading." },
  { name: "title", label: "Heading", type: "text", required: true },
  { name: "subtitle", label: "Sub-heading", type: "textarea" },
  { name: "ctaText", label: "Button text", type: "text", help: "Leave empty to hide the button." },
  { name: "ctaLink", label: "Button link", type: "text", placeholder: "/events" },
  { name: "isActive", label: "Show this section", type: "switch" },
];

const SectionCard = ({ section, onSaved }: { section: HomeSection; onSaved: () => void }) => {
  const toValues = (s: HomeSection): RecordValues => ({
    eyebrow: s.eyebrow ?? "",
    title: s.title ?? "",
    subtitle: s.subtitle ?? "",
    ctaText: s.ctaText ?? "",
    ctaLink: s.ctaLink ?? "",
    isActive: s.isActive,
  });

  const [values, setValues] = useState<RecordValues>(() => toValues(section));
  const { toast } = useToast();

  // Keep the form in step when the list is refetched after a save.
  useEffect(() => {
    setValues(toValues(section));
  }, [section.id, section.key]);

  const saveMutation = useMutation({
    mutationFn: async (payload: RecordValues) => {
      const res = await apiRequest(`/api/admin/home-sections/${section.key}`, "PUT", payload);
      if (!res.ok) throw new Error(await res.text());
      return res;
    },
    onSuccess: () => {
      onSaved();
      toast({ title: "Saved", description: `"${values.title}" is now live on the site.` });
    },
    onError: (error: Error) => {
      toast({ title: "Could not save", description: error.message, variant: "destructive" });
    },
  });

  const meta = SECTION_LABELS[section.key];

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg">{meta?.name ?? section.key}</CardTitle>
            <CardDescription>
              {meta?.where ?? "A section on the homepage."}{" "}
              <code className="text-xs text-gray-400">{section.key}</code>
            </CardDescription>
          </div>
          <Badge
            variant={section.isActive ? "default" : "secondary"}
            className={section.isActive ? "bg-green-100 text-green-800" : ""}
          >
            {section.isActive ? "Visible" : "Hidden"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <FieldGrid
          fields={FIELDS}
          values={values}
          onChange={(name, value) => setValues((prev) => ({ ...prev, [name]: value }))}
        />
        <div className="flex justify-end">
          <Button
            onClick={() => {
              if (String(values.title ?? "").trim() === "") {
                toast({
                  title: "Missing details",
                  description: "Please fill in: Heading",
                  variant: "destructive",
                });
                return;
              }
              saveMutation.mutate(values);
            }}
            disabled={saveMutation.isPending}
          >
            {saveMutation.isPending ? "Saving..." : "Save section"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const HomeSectionsPage = () => {
  const queryClient = useQueryClient();
  const { data: sections = [], isLoading } = useQuery<HomeSection[]>({
    queryKey: ["/api/home-sections"],
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/home-sections"] });
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="container mx-auto p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-1/3 rounded bg-gray-200" />
            <div className="h-64 rounded bg-gray-200" />
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="container mx-auto p-6">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Homepage Sections</h1>
            <p className="mt-1 max-w-2xl text-sm text-gray-600">
              The heading, sub-heading and button for each band on the homepage. The content inside
              each band is managed on its own page.
            </p>
          </div>
          <Button variant="outline" asChild>
            <a href="/" target="_blank" rel="noreferrer">
              <ExternalLink size={16} className="mr-2" />
              View on site
            </a>
          </Button>
        </div>

        <div className="space-y-6">
          {sections.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-sm text-gray-600">
                No homepage sections found.
              </CardContent>
            </Card>
          ) : (
            sections.map((section) => (
              <SectionCard key={section.key} section={section} onSaved={refresh} />
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default HomeSectionsPage;
