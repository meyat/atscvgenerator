import { ScoreResult } from "@/lib/atsScore";
import { Check, X } from "lucide-react";

interface Props {
  result: ScoreResult;
  jobDescription: string;
  onJobDescriptionChange: (v: string) => void;
}

function scoreColor(total: number) {
  if (total >= 80) return { ring: "#4C6B57", text: "text-sage", bg: "bg-sage-50" };
  if (total >= 50) return { ring: "#C4423E", text: "text-stamp", bg: "bg-stamp-50" };
  return { ring: "#C4423E", text: "text-stamp", bg: "bg-stamp-50" };
}

export function ScorePanel({ result, jobDescription, onJobDescriptionChange }: Props) {
  const { total, checks, matchedKeywords, missingKeywords } = result;
  const c = scoreColor(total);
  const circumference = 2 * Math.PI * 34;
  const offset = circumference - (total / 100) * circumference;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-navy-100 bg-white/60 p-3.5">
        <p className="mb-2 text-[11px] font-mono uppercase tracking-wider text-navy-400">
          Deskripsi Lowongan (opsional)
        </p>
        <textarea
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          rows={4}
          placeholder="Tempel deskripsi lowongan di sini untuk mengecek kecocokan kata kunci..."
          className="w-full resize-none rounded-md border border-navy-100 bg-paper px-3 py-2 text-xs leading-relaxed text-ink placeholder:text-ink/30 outline-none transition focus:border-navy-400 focus:ring-2 focus:ring-navy-100"
        />
      </div>

      <div className="flex items-center gap-4 rounded-lg border border-navy-100 bg-white/60 p-4">
        <div className="relative shrink-0">
          <svg width="88" height="88" viewBox="0 0 88 88" className="-rotate-90">
            <circle cx="44" cy="44" r="34" fill="none" stroke="#E8ECEF" strokeWidth="7" />
            <circle
              cx="44"
              cy="44"
              r="34"
              fill="none"
              stroke={c.ring}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`font-mono text-xl font-semibold ${c.text}`}>{total}</span>
            <span className="text-[8px] uppercase tracking-wide text-ink/40">skor</span>
          </div>
        </div>
        <div>
          <p className="font-display text-[15px] font-medium text-ink">Skor Kelolosan ATS</p>
          <p className="mt-0.5 text-xs text-ink/55">
            {total >= 80
              ? "CV kamu terstruktur rapi dan siap diproses sistem ATS."
              : total >= 50
              ? "Sudah cukup baik, tapi ada beberapa hal yang bisa diperkuat."
              : "Masih ada beberapa perbaikan penting sebelum dikirim."}
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-navy-100 bg-white/60 p-3.5">
        <p className="mb-2.5 text-[11px] font-mono uppercase tracking-wider text-navy-400">
          Lembar Pemeriksaan
        </p>
        <ul className="space-y-2.5">
          {checks
            .filter((c) => c.weight > 0)
            .map((check) => (
              <li key={check.id} className="flex gap-2.5">
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    check.passed ? "bg-sage-50 text-sage" : "bg-stamp-50 text-stamp"
                  }`}
                >
                  {check.passed ? <Check size={11} /> : <X size={11} />}
                </span>
                <div>
                  <p className="text-xs font-medium text-ink">{check.label}</p>
                  <p className="text-[11px] leading-relaxed text-ink/55">{check.detail}</p>
                </div>
              </li>
            ))}
        </ul>
      </div>

      {(matchedKeywords.length > 0 || missingKeywords.length > 0) && (
        <div className="rounded-lg border border-navy-100 bg-white/60 p-3.5">
          <p className="mb-2.5 text-[11px] font-mono uppercase tracking-wider text-navy-400">
            Kata Kunci Lowongan
          </p>
          {matchedKeywords.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5">
              {matchedKeywords.map((k) => (
                <span
                  key={k}
                  className="rounded-full bg-sage-50 px-2 py-0.5 font-mono text-[10px] text-sage"
                >
                  {k}
                </span>
              ))}
            </div>
          )}
          {missingKeywords.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {missingKeywords.map((k) => (
                <span
                  key={k}
                  className="rounded-full bg-stamp-50 px-2 py-0.5 font-mono text-[10px] text-stamp/80 line-through decoration-stamp/40"
                >
                  {k}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
