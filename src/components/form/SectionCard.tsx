import { ReactNode, useState } from "react";
import { ChevronDown, GripVertical, ArrowUp, ArrowDown } from "lucide-react";

interface SectionCardProps {
  index: number;
  title: string;
  children: ReactNode;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  defaultOpen?: boolean;
}

export function SectionCard({
  index,
  title,
  children,
  onMoveUp,
  onMoveDown,
  canMoveUp = true,
  canMoveDown = true,
  defaultOpen = true,
}: SectionCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-lg border border-navy-100 bg-white/60">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <GripVertical size={14} className="shrink-0 text-ink/25" />
        <span className="font-mono text-[11px] text-navy-400">
          {String(index).padStart(2, "0")}
        </span>
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex flex-1 items-center justify-between text-left"
        >
          <span className="font-display text-[15px] font-medium text-ink">{title}</span>
          <ChevronDown
            size={16}
            className={`text-ink/40 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
        {(onMoveUp || onMoveDown) && (
          <div className="flex items-center gap-1 pl-1">
            <button
              onClick={onMoveUp}
              disabled={!canMoveUp}
              aria-label={`Pindah ${title} ke atas`}
              className="rounded p-1 text-ink/40 hover:bg-navy-50 hover:text-navy disabled:opacity-20 disabled:hover:bg-transparent"
            >
              <ArrowUp size={14} />
            </button>
            <button
              onClick={onMoveDown}
              disabled={!canMoveDown}
              aria-label={`Pindah ${title} ke bawah`}
              className="rounded p-1 text-ink/40 hover:bg-navy-50 hover:text-navy disabled:opacity-20 disabled:hover:bg-transparent"
            >
              <ArrowDown size={14} />
            </button>
          </div>
        )}
      </div>
      {open && <div className="space-y-3 border-t border-navy-100 px-3.5 py-3.5">{children}</div>}
    </div>
  );
}
