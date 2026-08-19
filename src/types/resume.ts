export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  link: string;
  bullets: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string;
}

export type SectionId =
  | "summary"
  | "experience"
  | "education"
  | "projects"
  | "skills";

export interface ResumeData {
  personal: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  sectionOrder: SectionId[];
}

export const SECTION_LABELS: Record<SectionId, string> = {
  summary: "Ringkasan",
  experience: "Pengalaman Kerja",
  education: "Pendidikan",
  projects: "Proyek",
  skills: "Keahlian",
};

export const emptyResume: ResumeData = {
  personal: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
  },
  summary: "",
  experience: [],
  education: [],
  projects: [],
  skills: [],
  sectionOrder: ["summary", "experience", "education", "projects", "skills"],
};

export const sampleResume: ResumeData = {
  personal: {
    fullName: "Naya Pramesti",
    title: "Product Analyst",
    email: "naya.pramesti@email.com",
    phone: "+62 812-3456-7890",
    location: "Jakarta, Indonesia",
    linkedin: "linkedin.com/in/nayapramesti",
    website: "nayapramesti.dev",
  },
  summary:
    "Product analyst dengan 4 tahun pengalaman menerjemahkan data pengguna menjadi keputusan produk. Terbiasa bekerja lintas tim engineering, design, dan bisnis untuk meningkatkan retensi dan konversi melalui eksperimen berbasis data.",
  experience: [
    {
      id: "exp-1",
      role: "Product Analyst",
      company: "Rukita Digital",
      location: "Jakarta",
      startDate: "Jan 2023",
      endDate: "",
      current: true,
      bullets: [
        "Merancang dashboard retensi yang mengurangi waktu analisis mingguan tim produk dari 6 jam menjadi 45 menit",
        "Menjalankan 18 A/B test onboarding, menaikkan aktivasi pengguna baru sebesar 22 persen",
        "Berkoordinasi dengan 3 tim engineering untuk mendefinisikan event tracking yang konsisten di seluruh platform",
      ],
    },
    {
      id: "exp-2",
      role: "Data Analyst",
      company: "Sayurbox",
      location: "Jakarta",
      startDate: "Jul 2021",
      endDate: "Dec 2022",
      current: false,
      bullets: [
        "Membangun model prediksi churn pelanggan dengan akurasi 84 persen menggunakan Python dan scikit-learn",
        "Menyusun laporan performa mingguan untuk manajemen senior yang mempercepat keputusan restok gudang",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "Universitas Indonesia",
      degree: "S1",
      field: "Statistika",
      location: "Depok",
      startDate: "2017",
      endDate: "2021",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Dashboard Prediksi Harga Sewa",
      link: "github.com/nayap/rent-predictor",
      bullets: [
        "Membangun aplikasi web untuk memprediksi harga sewa kos di Jakarta menggunakan regresi linear dan Streamlit",
      ],
    },
  ],
  skills: [
    { id: "skill-1", label: "Analisis Data", items: "SQL, Python, Excel, Looker" },
    { id: "skill-2", label: "Tools", items: "Mixpanel, Amplitude, Figma, Jira" },
  ],
  sectionOrder: ["summary", "experience", "education", "projects", "skills"],
};
