import { SkillGroup } from "@/types/resume";
import { Field } from "./Field";
import { makeId } from "@/lib/id";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  value: SkillGroup[];
  onChange: (value: SkillGroup[]) => void;
}

export function SkillsForm({ value, onChange }: Props) {
  const update = (i: number, patch: Partial<SkillGroup>) => {
    const next = [...value];
    next[i] = { ...next[i], ...patch };
    onChange(next);
  };

  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  const add = () => onChange([...value, { id: makeId("skill"), label: "", items: "" }]);

  return (
    <div className="space-y-3">
      {value.map((group, i) => (
        <div key={group.id} className="flex items-end gap-2 rounded-md border border-navy-100 bg-paper p-3">
          <div className="w-1/3">
            <Field label="Kategori" value={group.label} onChange={(v) => update(i, { label: v })} placeholder="Bahasa Pemrograman" />
          </div>
          <div className="flex-1">
            <Field
              label="Keahlian (pisahkan dengan koma)"
              value={group.items}
              onChange={(v) => update(i, { items: v })}
              placeholder="SQL, Python, Excel"
            />
          </div>
          <button
            onClick={() => remove(i)}
            className="mb-0.5 shrink-0 rounded p-2 text-ink/30 hover:bg-stamp-50 hover:text-stamp"
            aria-label="Hapus kategori"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      <button
        onClick={add}
        className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-navy-100 py-2 text-xs font-medium text-navy-400 hover:border-navy-400 hover:text-navy"
      >
        <Plus size={13} /> Tambah kategori keahlian
      </button>
    </div>
  );
}
