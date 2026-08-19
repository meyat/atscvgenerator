import { ChangeEvent } from "react";

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}

export function Field({ label, value, onChange, placeholder, type = "text" }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-mono uppercase tracking-wider text-navy-400">
        {label}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        className="w-full rounded-md border border-navy-100 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/30 outline-none transition focus:border-navy-400 focus:ring-2 focus:ring-navy-100"
      />
    </label>
  );
}

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  hint?: string;
}

export function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
  hint,
}: TextAreaFieldProps) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[11px] font-mono uppercase tracking-wider text-navy-400">
          {label}
        </span>
        {hint && <span className="text-[11px] text-ink/40">{hint}</span>}
      </div>
      <textarea
        value={value}
        placeholder={placeholder}
        rows={rows}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        className="w-full resize-none rounded-md border border-navy-100 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/30 outline-none transition focus:border-navy-400 focus:ring-2 focus:ring-navy-100"
      />
    </label>
  );
}
