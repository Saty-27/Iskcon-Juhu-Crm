import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/components/admin/Layout";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Plus, ExternalLink } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  FieldGrid,
  FieldSpec,
  RecordValues,
  emptyRecord,
  missingRequired,
} from "./ContentFields";

interface ResourceManagerProps {
  title: string;
  description?: string;
  /** Admin list endpoint, also the base for POST / PUT / DELETE. */
  endpoint: string;
  /** Public endpoint the site reads, invalidated after every change. */
  publicEndpoint: string;
  fields: FieldSpec[];
  /** Singular noun used in buttons and messages, e.g. "explore card". */
  noun: string;
  /** Link to the part of the site this content drives. */
  previewHref?: string;
}

const ResourceManager = ({
  title,
  description,
  endpoint,
  publicEndpoint,
  fields,
  noun,
  previewHref,
}: ResourceManagerProps) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [values, setValues] = useState<RecordValues>(() => emptyRecord(fields));

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: items = [], isLoading } = useQuery<any[]>({
    queryKey: [endpoint],
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: [endpoint] });
    queryClient.invalidateQueries({ queryKey: [publicEndpoint] });
  };

  const saveMutation = useMutation({
    mutationFn: async (payload: RecordValues) => {
      const res =
        editingId === null
          ? await apiRequest(endpoint, "POST", payload)
          : await apiRequest(`${endpoint}/${editingId}`, "PUT", payload);
      if (!res.ok) throw new Error(await res.text());
      return res;
    },
    onSuccess: () => {
      refresh();
      toast({
        title: "Saved",
        description: `The ${noun} is now live on the site.`,
      });
      setDialogOpen(false);
      setEditingId(null);
    },
    onError: (error: Error) => {
      toast({ title: "Could not save", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest(`${endpoint}/${id}`, "DELETE");
      if (!res.ok) throw new Error(await res.text());
      return res;
    },
    onSuccess: () => {
      refresh();
      toast({ title: "Deleted", description: `The ${noun} was removed from the site.` });
    },
    onError: (error: Error) => {
      toast({ title: "Could not delete", description: error.message, variant: "destructive" });
    },
  });

  const openCreate = () => {
    setEditingId(null);
    setValues(emptyRecord(fields));
    setDialogOpen(true);
  };

  const openEdit = (item: any) => {
    const next: RecordValues = {};
    for (const f of fields) {
      next[f.name] = item[f.name] ?? emptyRecord([f])[f.name];
    }
    setEditingId(item.id);
    setValues(next);
    setDialogOpen(true);
  };

  const handleSubmit = () => {
    const missing = missingRequired(fields, values);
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

  const columns = fields.filter((f) => f.inTable);
  const hasActive = fields.some((f) => f.name === "isActive");

  const renderCell = (field: FieldSpec, item: any) => {
    const value = item[field.name];
    if (field.type === "image") {
      return value ? (
        <img src={value} alt="" className="h-10 w-16 rounded object-cover" />
      ) : (
        <span className="text-xs text-gray-400">None</span>
      );
    }
    if (field.type === "icon") {
      return (
        <span className="flex items-center gap-2">
          <i className={`${value || "ri-question-line"} text-lg`} />
          <code className="text-xs text-gray-500">{value}</code>
        </span>
      );
    }
    if (field.type === "switch") {
      return value ? "Yes" : "No";
    }
    const text = String(value ?? "");
    return text.length > 70 ? `${text.slice(0, 70)}...` : text || <span className="text-xs text-gray-400">—</span>;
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
            <Button onClick={openCreate}>
              <Plus size={16} className="mr-2" />
              Add {noun}
            </Button>
          </div>
        </div>

        <div className="rounded-lg bg-white shadow">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((f) => (
                  <TableHead key={f.name}>{f.label}</TableHead>
                ))}
                {hasActive && <TableHead>Status</TableHead>}
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length + (hasActive ? 2 : 1)} className="py-8 text-center">
                    Nothing here yet. Add your first {noun}.
                  </TableCell>
                </TableRow>
              ) : (
                items.map((item) => (
                  <TableRow key={item.id}>
                    {columns.map((f) => (
                      <TableCell key={f.name}>{renderCell(f, item)}</TableCell>
                    ))}
                    {hasActive && (
                      <TableCell>
                        <Badge
                          variant={item.isActive ? "default" : "secondary"}
                          className={item.isActive ? "bg-green-100 text-green-800" : ""}
                        >
                          {item.isActive ? "Visible" : "Hidden"}
                        </Badge>
                      </TableCell>
                    )}
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => openEdit(item)}>
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => {
                            if (confirm(`Delete this ${noun}? This cannot be undone.`)) {
                              deleteMutation.mutate(item.id);
                            }
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingId === null ? `Add ${noun}` : `Edit ${noun}`}
              </DialogTitle>
              <DialogDescription>
                Changes appear on the public site as soon as you save.
              </DialogDescription>
            </DialogHeader>

            <FieldGrid
              fields={fields}
              values={values}
              onChange={(name, value) => setValues((prev) => ({ ...prev, [name]: value }))}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="button" onClick={handleSubmit} disabled={saveMutation.isPending}>
                {saveMutation.isPending ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default ResourceManager;
