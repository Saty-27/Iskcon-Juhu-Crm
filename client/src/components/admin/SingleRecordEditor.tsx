import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/components/admin/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { FieldGrid, FieldSpec, RecordValues, emptyRecord, missingRequired } from "./ContentFields";

interface Group {
  heading: string;
  description?: string;
  fields: FieldSpec[];
}

interface SingleRecordEditorProps {
  title: string;
  description?: string;
  /** Public endpoint the record is read from. */
  readEndpoint: string;
  /** Admin endpoint the record is written to with PUT. */
  writeEndpoint: string;
  groups: Group[];
  previewHref?: string;
}

/**
 * Editor for a homepage block that exists as exactly one row, such as the
 * site-wide settings or the About band.
 */
const SingleRecordEditor = ({
  title,
  description,
  readEndpoint,
  writeEndpoint,
  groups,
  previewHref,
}: SingleRecordEditorProps) => {
  const allFields = groups.flatMap((g) => g.fields);
  const [values, setValues] = useState<RecordValues>(() => emptyRecord(allFields));
  const [loaded, setLoaded] = useState(false);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<any>({ queryKey: [readEndpoint] });

  useEffect(() => {
    if (!data || loaded) return;
    const next: RecordValues = {};
    for (const f of allFields) {
      next[f.name] = data[f.name] ?? emptyRecord([f])[f.name];
    }
    setValues(next);
    setLoaded(true);
  }, [data, loaded, allFields]);

  const saveMutation = useMutation({
    mutationFn: async (payload: RecordValues) => {
      const res = await apiRequest(writeEndpoint, "PUT", payload);
      if (!res.ok) throw new Error(await res.text());
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [readEndpoint] });
      toast({ title: "Saved", description: "The site has been updated." });
    },
    onError: (error: Error) => {
      toast({ title: "Could not save", description: error.message, variant: "destructive" });
    },
  });

  const handleSave = () => {
    const missing = missingRequired(allFields, values);
    if (missing.length > 0) {
      toast({
        title: "Missing details",
        description: `Please fill in: ${missing.join(", ")}`,
        variant: "destructive",
      });
      return;
    }
    saveMutation.mutate(values);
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
            <h1 className="text-2xl font-semibold">{title}</h1>
            {description && <p className="mt-1 max-w-2xl text-sm text-gray-600">{description}</p>}
          </div>
          <div className="flex items-center gap-2">
            {previewHref && (
              <Button variant="outline" asChild>
                <a href={previewHref} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} className="mr-2" />
                  View on site
                </a>
              </Button>
            )}
            <Button onClick={handleSave} disabled={saveMutation.isPending}>
              {saveMutation.isPending ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {groups.map((group) => (
            <Card key={group.heading}>
              <CardHeader>
                <CardTitle className="text-lg">{group.heading}</CardTitle>
                {group.description && <CardDescription>{group.description}</CardDescription>}
              </CardHeader>
              <CardContent>
                <FieldGrid
                  fields={group.fields}
                  values={values}
                  onChange={(name, value) => setValues((prev) => ({ ...prev, [name]: value }))}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Button onClick={handleSave} disabled={saveMutation.isPending}>
            {saveMutation.isPending ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default SingleRecordEditor;
