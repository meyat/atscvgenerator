import { Plus, X } from "lucide-react";

interface Props {
  bullets: string[];
  onChange: (bullets: string[]) => void;
}

export function BulletList({ bullets, onChange }: Props) {
  const update = (i: number, v: string) => {
    const next = [...bullets];
    next[i] = v;
    onChange(next);
  };

  const remove = (i: number) => onChange(bullets.filter((_, idx) => idx !== i));
  const add = () => onChange([...bullets, ""]);

  return (
    <div className="space-y-2">
      <span className="mb-1 block text-[11px] font-mono uppercase tracking-wider text-navy-400">
        Poin Pencapaian
      </span>
      {bullets.map((b, i) => (
        <div key={i} className="flex items-start gap-2">
          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
          <textarea
            value={b}
            rows={2}
            onChange={(e) => update(i, e.target.value)}
            placeholder="Meningkatkan konversi checkout sebesar 15% melalui redesign alur pembayaran"
            className="w-full resize-none rounded-md border border-navy-100 bg-paper px-3 py-1.5 text-sm text-ink placeholder:text-ink/30 outline-none transition focus:border-navy-400 focus:ring-2 focus:ring-navy-100"
          />
          <button
            onClick={() => remove(i)}
            aria-label="Hapus poin"
            className="mt-1.5 shrink-0 rounded p-1 text-ink/30 hover:bg-stamp-50 hover:text-stamp"
          >
            <X size={14} />
          </button>
        </div>
      ))}
      <button
        onClick={add}
        className="flex items-center gap-1.5 rounded-md border border-dashed border-navy-100 px-2.5 py-1.5 text-xs font-medium text-navy-400 hover:border-navy-400 hover:text-navy"
      >
        <Plus size={13} /> Tambah poin
      </button>
    </div>
  );
}
