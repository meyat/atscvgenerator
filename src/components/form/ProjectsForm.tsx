import { ProjectItem } from "@/types/resume";
import { Field } from "./Field";
import { BulletList } from "./BulletList";
import { makeId } from "@/lib/id";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  value: ProjectItem[];
  onChange: (value: ProjectItem[]) => void;
}

export function ProjectsForm({ value, onChange }: Props) {
  const update = (i: number, patch: Partial<ProjectItem>) => {
    const next = [...value];
    next[i] = { ...next[i], ...patch };
    onChange(next);
  };

  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  const add = () =>
    onChange([...value, { id: makeId("proj"), name: "", link: "", bullets: [""] }]);

  return (
    <div className="space-y-3">
      {value.map((proj, i) => (
        <div key={proj.id} className="rounded-md border border-navy-100 bg-paper p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] text-navy-400">Proyek {i + 1}</span>
            <button
              onClick={() => remove(i)}
              className="rounded p-1 text-ink/30 hover:bg-stamp-50 hover:text-stamp"
              aria-label="Hapus proyek"
            >
              <Trash2 size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Nama Proyek" value={proj.name} onChange={(v) => update(i, { name: v })} placeholder="Dashboard Prediksi Harga" />
            <Field label="Tautan" value={proj.link} onChange={(v) => update(i, { link: v })} placeholder="github.com/..." />
          </div>
          <div className="mt-3">
            <BulletList bullets={proj.bullets} onChange={(b) => update(i, { bullets: b })} />
          </div>
        </div>
      ))}
      <button
        onClick={add}
        className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-navy-100 py-2 text-xs font-medium text-navy-400 hover:border-navy-400 hover:text-navy"
      >
        <Plus size={13} /> Tambah proyek
      </button>
    </div>
  );
}
