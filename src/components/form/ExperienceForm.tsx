import { ExperienceItem } from "@/types/resume";
import { Field } from "./Field";
import { BulletList } from "./BulletList";
import { makeId } from "@/lib/id";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  value: ExperienceItem[];
  onChange: (value: ExperienceItem[]) => void;
}

export function ExperienceForm({ value, onChange }: Props) {
  const update = (i: number, patch: Partial<ExperienceItem>) => {
    const next = [...value];
    next[i] = { ...next[i], ...patch };
    onChange(next);
  };

  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  const add = () =>
    onChange([
      ...value,
      {
        id: makeId("exp"),
        role: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        bullets: [""],
      },
    ]);

  return (
    <div className="space-y-3">
      {value.map((exp, i) => (
        <div key={exp.id} className="rounded-md border border-navy-100 bg-paper p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] text-navy-400">Pekerjaan {i + 1}</span>
            <button
              onClick={() => remove(i)}
              className="rounded p-1 text-ink/30 hover:bg-stamp-50 hover:text-stamp"
              aria-label="Hapus pengalaman"
            >
              <Trash2 size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Posisi" value={exp.role} onChange={(v) => update(i, { role: v })} placeholder="Product Analyst" />
            <Field label="Perusahaan" value={exp.company} onChange={(v) => update(i, { company: v })} placeholder="Nama Perusahaan" />
            <Field label="Lokasi" value={exp.location} onChange={(v) => update(i, { location: v })} placeholder="Jakarta" />
            <div className="grid grid-cols-2 gap-2">
              <Field label="Mulai" value={exp.startDate} onChange={(v) => update(i, { startDate: v })} placeholder="Jan 2023" />
              <Field
                label="Selesai"
                value={exp.current ? "Sekarang" : exp.endDate}
                onChange={(v) => update(i, { endDate: v })}
                placeholder="Dec 2024"
              />
            </div>
          </div>
          <label className="mt-2 flex items-center gap-2 text-xs text-ink/60">
            <input
              type="checkbox"
              checked={exp.current}
              onChange={(e) => update(i, { current: e.target.checked })}
              className="h-3.5 w-3.5 accent-navy-600"
            />
            Masih bekerja di sini
          </label>
          <div className="mt-3">
            <BulletList bullets={exp.bullets} onChange={(b) => update(i, { bullets: b })} />
          </div>
        </div>
      ))}
      <button
        onClick={add}
        className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-navy-100 py-2 text-xs font-medium text-navy-400 hover:border-navy-400 hover:text-navy"
      >
        <Plus size={13} /> Tambah pengalaman kerja
      </button>
    </div>
  );
}
