import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ImageUploadField from "./ImageUploadField";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "switch"
  | "image"
  | "icon"
  | "select";

export interface FieldSpec {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  help?: string;
  /** Options for a select field. */
  options?: { value: string; label: string }[];
  /** Blocks submit when empty. */
  required?: boolean;
  /** Value used for a new record. */
  defaultValue?: string | number | boolean;
  /** Render as a column in the list table. */
  inTable?: boolean;
  /** Full width inside the two-column dialog grid. */
  wide?: boolean;
  /** Preview aspect ratio for an image field. */
  ratio?: string;
}

export type RecordValues = Record<string, any>;

export function emptyRecord(fields: FieldSpec[]): RecordValues {
  const out: RecordValues = {};
  for (const f of fields) {
    if (f.defaultValue !== undefined) {
      out[f.name] = f.defaultValue;
    } else if (f.type === "switch") {
      out[f.name] = true;
    } else if (f.type === "number") {
      out[f.name] = 0;
    } else {
      out[f.name] = "";
    }
  }
  return out;
}

export function missingRequired(fields: FieldSpec[], values: RecordValues): string[] {
  return fields
    .filter((f) => f.required && String(values[f.name] ?? "").trim() === "")
    .map((f) => f.label);
}

interface FieldInputProps {
  field: FieldSpec;
  value: any;
  onChange: (value: any) => void;
}

/** Renders one editable field from its spec. */
export const FieldInput = ({ field, value, onChange }: FieldInputProps) => {
  if (field.type === "image") {
    return (
      <ImageUploadField
        label={field.label}
        value={value ?? ""}
        onChange={onChange}
        help={field.help}
        ratio={field.ratio}
      />
    );
  }

  if (field.type === "switch") {
    return (
      <div className="flex flex-row items-center justify-between rounded-lg border p-3">
        <div className="space-y-0.5">
          <Label>{field.label}</Label>
          {field.help && <p className="text-xs text-gray-500">{field.help}</p>}
        </div>
        <Switch checked={Boolean(value)} onCheckedChange={onChange} />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Label>{field.label}</Label>

      {field.type === "textarea" && (
        <Textarea
          className="min-h-[110px]"
          placeholder={field.placeholder}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {field.type === "number" && (
        <Input
          type="number"
          placeholder={field.placeholder}
          value={value ?? 0}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        />
      )}

      {field.type === "select" && (
        <Select value={String(value ?? "")} onValueChange={onChange}>
          <SelectTrigger>
            <SelectValue placeholder={field.placeholder ?? "Select"} />
          </SelectTrigger>
          <SelectContent>
            {(field.options ?? []).map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {field.type === "icon" && (
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-gray-50">
            <i className={`${value || "ri-question-line"} text-xl text-gray-700`} />
          </span>
          <Input
            placeholder={field.placeholder ?? "ri-calendar-line"}
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      )}

      {field.type === "text" && (
        <Input
          placeholder={field.placeholder}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {field.help && <p className="text-xs text-gray-500">{field.help}</p>}
    </div>
  );
};

/** Renders a whole field set in a responsive two-column grid. */
export const FieldGrid = ({
  fields,
  values,
  onChange,
}: {
  fields: FieldSpec[];
  values: RecordValues;
  onChange: (name: string, value: any) => void;
}) => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    {fields.map((field) => (
      <div
        key={field.name}
        className={
          field.wide || field.type === "textarea" || field.type === "image"
            ? "md:col-span-2"
            : ""
        }
      >
        <FieldInput
          field={field}
          value={values[field.name]}
          onChange={(v) => onChange(field.name, v)}
        />
      </div>
    ))}
  </div>
);
