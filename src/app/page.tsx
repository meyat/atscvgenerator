import Link from "next/link";
import {
  FileStack,
  ArrowUpRight,
  ArrowRight,
  PlayCircle,
  Check,
  Zap,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  CalendarDays,
} from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f7f4] text-[#202321]">
      <header className="relative z-20 mx-auto flex max-w-[1240px] items-center justify-between px-6 py-7 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="MyResume — beranda">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1e4938] text-[#d5f36c]">
            <FileStack size={19} />
          </span>
          <span className="font-display text-[21px] font-bold tracking-[-0.03em]">myresume</span>
        </Link>

        <nav className="hidden items-center gap-9 text-[14px] font-medium text-[#656b65] md:flex">
          <a href="#produk" className="transition-colors hover:text-[#1e4938]">
            Produk
          </a>
          <a href="#fitur" className="transition-colors hover:text-[#1e4938]">
            Fitur
          </a>
        </nav>

        <div className="flex items-center gap-4 sm:gap-5">
          <span className="hidden text-[13px] font-medium text-[#7c827b] sm:block">
            Gratis, tanpa akun
          </span>
          <Link
            href="/build"
            className="inline-flex min-h-11 items-center rounded-full bg-[#1e4938] px-5 text-[14px] font-bold text-white shadow-[0_5px_14px_rgba(30,73,56,.16)] transition-transform hover:-translate-y-0.5"
          >
            Mulai susun CV <ArrowUpRight size={16} className="ml-2" />
          </Link>
        </div>
      </header>

      <main className="relative">
        <section className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-6 pb-20 pt-16 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:pt-20">
          <div className="relative z-10">
            <h1 className="max-w-[560px] font-display text-[52px] font-bold leading-[.98] tracking-[-.03em] text-[#1e4938] sm:text-[62px]">
              CV yang matang.
              <br />
              <span className="text-[#7a9c2e]">Lolos di mesin ATS.</span>
            </h1>
            <p className="mt-7 max-w-[460px] text-[18px] leading-8 text-[#626a62]">
              MyResume kasih kamu satu tempat buat nyusun, mengecek skor kelolosan, dan mengunduh CV —
              tanpa perlu nebak-nebak format mana yang aman diparsing sistem ATS.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/build"
                className="inline-flex min-h-14 items-center rounded-full bg-[#1e4938] px-7 text-[15px] font-bold text-white transition-all hover:bg-[#2d604a] hover:shadow-lg"
              >
                Mulai susun CV gratis <ArrowRight size={18} className="ml-3" />
              </Link>
              <Link
                href="/build"
                className="inline-flex min-h-14 items-center rounded-full border border-[#ccd1c8] px-6 text-[15px] font-bold text-[#1e4938] transition-colors hover:border-[#1e4938]"
              >
                <PlayCircle size={19} className="mr-2" /> Lihat cara kerjanya
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-3 text-[13px] text-[#7c827b]">
              <span className="flex -space-x-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f7f7f4] bg-[#e1b28d] text-[10px] font-bold">
                  NP
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f7f7f4] bg-[#bac7d6] text-[10px] font-bold">
                  RS
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f7f7f4] bg-[#d6c48b] text-[10px] font-bold">
                  AF
                </span>
              </span>
              <span>Dipakai pencari kerja dari berbagai latar belakang</span>
            </div>
          </div>

          <div id="produk" className="relative min-h-[440px] lg:mt-3">
            <div className="grid-paper absolute -right-10 -top-14 h-[460px] w-[620px] rounded-[48px] opacity-70" />
            <div className="relative z-10 mx-auto max-w-[620px] rotate-[1deg] rounded-[22px] border border-[#dfe2da] bg-white p-3 shadow-[0_25px_70px_rgba(43,66,53,.14)]">
              <div className="rounded-[14px] border border-[#edf0eb] bg-[#fafbf9] p-5">
                <div className="flex items-center justify-between border-b border-[#e8ebe6] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e3f0bb] text-[#34533f]">
                      <FileStack size={16} />
                    </span>
                    <div>
                      <p className="text-[13px] font-bold">Ringkasan CV</p>
                      <p className="text-[11px] text-[#929990]">Naya Pramesti · Product Analyst</p>
                    </div>
                  </div>
                  <button className="flex h-9 items-center gap-2 rounded-lg border border-[#e0e5dd] bg-white px-3 text-[11px] font-bold">
                    <CalendarDays size={13} /> Template: Modern <ChevronDown size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-3 py-5">
                  <div className="rounded-xl bg-[#f1f6e5] p-4">
                    <p className="text-[11px] text-[#657263]">Skor ATS</p>
                    <p className="mt-2 text-[27px] font-bold text-[#1e4938]">92</p>
                    <p className="mt-1 text-[10px] font-bold text-[#799b35]">Siap dikirim</p>
                  </div>
                  <div className="rounded-xl bg-[#f5f5f1] p-4">
                    <p className="text-[11px] text-[#657263]">Kata kunci cocok</p>
                    <p className="mt-2 text-[27px] font-bold text-[#1e4938]">14/18</p>
                    <p className="mt-1 text-[10px] font-bold text-[#799b35]">dari deskripsi lowongan</p>
                  </div>
                  <div className="rounded-xl bg-[#f5f5f1] p-4">
                    <p className="text-[11px] text-[#657263]">Estimasi panjang</p>
                    <p className="mt-2 text-[27px] font-bold text-[#1e4938]">1 hal.</p>
                    <p className="mt-1 text-[10px] font-bold text-[#799b35]">pas satu halaman</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#e7ebe4] bg-white p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-[13px] font-bold">Lembar pemeriksaan</p>
                    <span className="text-[11px] font-bold text-[#68853c]">5 dari 6 lolos</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-[#b7d54d]" />
                      <span className="w-36 text-[11px] font-bold">Info kontak lengkap</span>
                      <div className="h-2 flex-1 rounded-full bg-[#edf0e9]">
                        <div className="h-2 w-full rounded-full bg-[#93b549]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-[#93b549]" />
                      <span className="w-36 text-[11px] font-bold">Pencapaian terukur</span>
                      <div className="h-2 flex-1 rounded-full bg-[#edf0e9]">
                        <div className="h-2 w-[80%] rounded-full bg-[#93b549]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-[#d5a34c]" />
                      <span className="w-36 text-[11px] font-bold">Kata kunci lowongan</span>
                      <div className="h-2 flex-1 rounded-full bg-[#edf0e9]">
                        <div className="h-2 w-[65%] rounded-full bg-[#d5a34c]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-2 z-20 flex items-center gap-3 rounded-2xl border border-[#e1e5dd] bg-white px-4 py-3 shadow-[0_12px_30px_rgba(43,66,53,.12)]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e2f1b9] text-[#557132]">
                <Check size={16} />
              </span>
              <div>
                <p className="text-[12px] font-bold">CV siap diunduh</p>
                <p className="text-[10px] text-[#8b918a]">Format PDF &amp; Word · aman ATS</p>
              </div>
            </div>
          </div>
        </section>

        <section id="fitur" className="border-t border-[#e4e6df] bg-[#eef1e9] px-6 py-9 sm:px-8">
          <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-6 md:flex-row md:items-center">
            <p className="text-[13px] font-bold uppercase tracking-[.16em] text-[#748074]">
              Semua yang kamu butuhkan buat CV yang lolos ATS
            </p>
            <div className="flex flex-wrap gap-8 text-[13px] font-bold text-[#425c4b]">
              <span>
                <Zap size={15} className="mr-2 inline text-[#8baa36]" />
                Live preview, langsung terlihat
              </span>
              <span>
                <ShieldCheck size={15} className="mr-2 inline text-[#8baa36]" />
                Tanpa server — semua diproses di browser kamu
              </span>
              <span>
                <Sparkles size={15} className="mr-2 inline text-[#8baa36]" />
                Dibuat untuk manusia & mesin
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
