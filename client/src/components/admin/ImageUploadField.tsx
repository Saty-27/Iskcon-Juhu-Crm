import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Upload, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  help?: string;
  /** Aspect ratio for the preview box, e.g. "1.55 / 1". */
  ratio?: string;
}

/**
 * Image picker used by the homepage admin screens. Uploads through the
 * admin-only /api/upload/gallery endpoint and also accepts a pasted path so
 * images already sitting in client/public can be referenced directly.
 */
const ImageUploadField = ({ label, value, onChange, help, ratio = "1.55 / 1" }: ImageUploadFieldProps) => {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFile = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const token = localStorage.getItem("authToken");
      const res = await fetch("/api/upload/gallery", {
        method: "POST",
        credentials: "include",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      const data = await res.json();
      if (!data.imageUrl) {
        throw new Error("Upload did not return an image URL");
      }
      onChange(data.imageUrl);
      toast({ title: "Image uploaded", description: data.imageUrl });
    } catch (error) {
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Could not upload the image",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {value ? (
        <div className="relative w-full max-w-xs overflow-hidden rounded-lg border bg-gray-50" style={{ aspectRatio: ratio }}>
          <img src={value} alt="" className="h-full w-full object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white hover:bg-black/80"
            aria-label="Remove image"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <div
          className="flex w-full max-w-xs items-center justify-center rounded-lg border-2 border-dashed bg-gray-50 text-sm text-gray-400"
          style={{ aspectRatio: ratio }}
        >
          No image selected
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? <Loader2 size={14} className="mr-2 animate-spin" /> : <Upload size={14} className="mr-2" />}
          {uploading ? "Uploading..." : "Upload image"}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>

      <Input
        value={value}
        placeholder="/images/explore/darshan.webp"
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="text-xs text-gray-500">
        {help ?? "Upload a file, or paste a path that is already served by the site."}
      </p>
    </div>
  );
};

export default ImageUploadField;
