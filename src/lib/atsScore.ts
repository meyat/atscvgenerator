import { ResumeData } from "@/types/resume";

export interface ScoreCheck {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
  weight: number;
}

export interface ScoreResult {
  total: number;
  checks: ScoreCheck[];
  matchedKeywords: string[];
  missingKeywords: string[];
}

const STOPWORDS = new Set([
  "dan", "atau", "yang", "untuk", "dengan", "dari", "pada", "ke", "di",
  "the", "and", "or", "for", "with", "from", "to", "of", "in", "on", "a",
  "an", "is", "are", "we", "you", "our", "this", "that", "as", "be", "will",
  "your", "have", "has", "job", "role", "team", "years", "experience",
  "requirements", "responsibilities", "about", "years", "including",
]);

const ACTION_VERBS = [
  "led", "built", "designed", "launched", "managed", "created", "improved",
  "reduced", "increased", "developed", "implemented", "drove", "delivered",
  "membangun", "merancang", "meningkatkan", "mengurangi", "memimpin",
  "mengembangkan", "menyusun", "menjalankan", "mengelola", "menciptakan",
  "menerjemahkan", "berkoordinasi", "berhasil",
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u00C0-\u024F\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

function resumeToText(resume: ResumeData): string {
  const parts: string[] = [resume.summary];
  resume.experience.forEach((e) => {
    parts.push(e.role, e.company, ...e.bullets);
  });
  resume.education.forEach((e) => parts.push(e.degree, e.field, e.school));
  resume.projects.forEach((p) => parts.push(p.name, ...p.bullets));
  resume.skills.forEach((s) => parts.push(s.label, s.items));
  return parts.join(" \n ");
}

export function computeAtsScore(
  resume: ResumeData,
  jobDescription: string
): ScoreResult {
  const checks: ScoreCheck[] = [];
  const resumeText = resumeToText(resume);
  const resumeTextLower = resumeText.toLowerCase();

  // Contact info completeness
  const hasEmail = /\S+@\S+\.\S+/.test(resume.personal.email);
  const hasPhone = resume.personal.phone.trim().length >= 6;
  checks.push({
    id: "contact",
    label: "Info kontak lengkap",
    passed: hasEmail && hasPhone,
    detail:
      hasEmail && hasPhone
        ? "Email dan nomor telepon terdeteksi."
        : "Lengkapi email dan nomor telepon yang valid.",
    weight: 10,
  });

  // Summary present
  const summaryWords = resume.summary.trim().split(/\s+/).filter(Boolean);
  checks.push({
    id: "summary",
    label: "Ringkasan profil",
    passed: summaryWords.length >= 15,
    detail:
      summaryWords.length >= 15
        ? "Ringkasan cukup informatif."
        : "Tulis ringkasan minimal 15 kata yang merangkum keahlian utama.",
    weight: 10,
  });

  // Has quantifiable bullets (contains a digit)
  const allBullets = resume.experience.flatMap((e) => e.bullets);
  const quantified = allBullets.filter((b) => /\d/.test(b));
  checks.push({
    id: "quantify",
    label: "Pencapaian terukur (angka)",
    passed: allBullets.length > 0 && quantified.length / allBullets.length >= 0.4,
    detail:
      allBullets.length === 0
        ? "Tambahkan poin pengalaman kerja terlebih dahulu."
        : quantified.length / allBullets.length >= 0.4
        ? `${quantified.length} dari ${allBullets.length} poin memakai angka/metrik.`
        : "Tambahkan angka atau metrik pada lebih banyak poin (mis. 'meningkat 20%').",
    weight: 20,
  });

  // Action verbs at start of bullets
  const startsWithVerb = allBullets.filter((b) => {
    const first = b.trim().split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "");
    return ACTION_VERBS.some((v) => first === v || first?.startsWith(v.slice(0, 5)));
  });
  checks.push({
    id: "verbs",
    label: "Diawali kata kerja aktif",
    passed: allBullets.length > 0 && startsWithVerb.length / allBullets.length >= 0.5,
    detail:
      allBullets.length === 0
        ? "Belum ada poin pengalaman untuk diperiksa."
        : startsWithVerb.length / allBullets.length >= 0.5
        ? "Sebagian besar poin diawali kata kerja aktif."
        : "Mulai lebih banyak poin dengan kata kerja aktif seperti 'membangun', 'memimpin', 'meningkatkan'.",
    weight: 15,
  });

  // Length check
  const totalWords = tokenize(resumeText).length;
  checks.push({
    id: "length",
    label: "Panjang konten wajar",
    passed: totalWords >= 80 && totalWords <= 700,
    detail:
      totalWords < 80
        ? "Konten masih terlalu sedikit untuk dianalisis ATS secara akurat."
        : totalWords > 700
        ? "Konten cukup panjang — pertimbangkan memangkas ke 1-2 halaman."
        : "Panjang konten dalam rentang wajar untuk satu halaman.",
    weight: 10,
  });

  // Section coverage
  const hasExperience = resume.experience.length > 0;
  const hasEducation = resume.education.length > 0;
  const hasSkills = resume.skills.length > 0;
  const sectionsPresent = [hasExperience, hasEducation, hasSkills].filter(Boolean).length;
  checks.push({
    id: "sections",
    label: "Struktur bagian standar",
    passed: sectionsPresent === 3,
    detail:
      sectionsPresent === 3
        ? "Pengalaman, pendidikan, dan keahlian semuanya terisi."
        : "Lengkapi bagian pengalaman, pendidikan, dan keahlian agar parser ATS mengenali struktur CV.",
    weight: 10,
  });

  // Keyword match against job description
  let matchedKeywords: string[] = [];
  let missingKeywords: string[] = [];
  let keywordScore = 25;

  if (jobDescription.trim().length > 20) {
    const jdTokens = tokenize(jobDescription);
    const freq = new Map<string, number>();
    jdTokens.forEach((t) => freq.set(t, (freq.get(t) || 0) + 1));
    const topKeywords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20)
      .map(([w]) => w);

    matchedKeywords = topKeywords.filter((k) => resumeTextLower.includes(k));
    missingKeywords = topKeywords.filter((k) => !resumeTextLower.includes(k));

    const matchRatio = topKeywords.length ? matchedKeywords.length / topKeywords.length : 0;
    checks.push({
      id: "keywords",
      label: "Kecocokan kata kunci lowongan",
      passed: matchRatio >= 0.5,
      detail: `${matchedKeywords.length} dari ${topKeywords.length} kata kunci utama lowongan ditemukan di CV.`,
      weight: keywordScore,
    });
  } else {
    checks.push({
      id: "keywords",
      label: "Kecocokan kata kunci lowongan",
      passed: true,
      detail: "Tempel deskripsi lowongan untuk mengecek kecocokan kata kunci.",
      weight: 0,
    });
    keywordScore = 0;
  }

  const totalWeight = checks.reduce((sum, c) => sum + c.weight, 0) || 1;
  const earned = checks.reduce((sum, c) => sum + (c.passed ? c.weight : 0), 0);
  const total = Math.round((earned / totalWeight) * 100);

  return { total, checks, matchedKeywords, missingKeywords };
}
