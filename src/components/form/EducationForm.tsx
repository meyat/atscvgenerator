import { EducationItem } from "@/types/resume";
import { Field } from "./Field";
import { makeId } from "@/lib/id";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  value: EducationItem[];
  onChange: (value: EducationItem[]) => void;
}

export function EducationForm({ value, onChange }: Props) {
  const update = (i: number, patch: Partial<EducationItem>) => {
    const next = [...value];
    next[i] = { ...next[i], ...patch };
    onChange(next);
  };

  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  const add = () =>
    onChange([
      ...value,
      {
        id: makeId("edu"),
        school: "",
        degree: "",
        field: "",
        location: "",
        startDate: "",
        endDate: "",
      },
    ]);

  return (
    <div className="space-y-3">
      {value.map((edu, i) => (
        <div key={edu.id} className="rounded-md border border-navy-100 bg-paper p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] text-navy-400">Pendidikan {i + 1}</span>
            <button
              onClick={() => remove(i)}
              className="rounded p-1 text-ink/30 hover:bg-stamp-50 hover:text-stamp"
              aria-label="Hapus pendidikan"
            >
              <Trash2 size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <Field label="Institusi" value={edu.school} onChange={(v) => update(i, { school: v })} placeholder="Universitas Indonesia" />
            </div>
            <Field label="Jenjang" value={edu.degree} onChange={(v) => update(i, { degree: v })} placeholder="S1" />
            <Field label="Jurusan" value={edu.field} onChange={(v) => update(i, { field: v })} placeholder="Statistika" />
            <Field label="Mulai" value={edu.startDate} onChange={(v) => update(i, { startDate: v })} placeholder="2017" />
            <Field label="Selesai" value={edu.endDate} onChange={(v) => update(i, { endDate: v })} placeholder="2021" />
          </div>
        </div>
      ))}
      <button
        onClick={add}
        className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-navy-100 py-2 text-xs font-medium text-navy-400 hover:border-navy-400 hover:text-navy"
      >
        <Plus size={13} /> Tambah pendidikan
      </button>
    </div>
  );
}
