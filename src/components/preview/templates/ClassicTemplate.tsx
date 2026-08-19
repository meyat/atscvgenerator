import { ResumeData } from "@/types/resume";

export function ClassicTemplate({ resume }: { resume: ResumeData }) {
  const { personal } = resume;
  const contactLine = [personal.location, personal.email, personal.phone, personal.linkedin, personal.website]
    .filter(Boolean)
    .join("  •  ");

  const renderSection = (id: string) => {
    switch (id) {
      case "summary":
        return resume.summary ? (
          <section key={id} className="mb-4">
            <h2 className="mb-1.5 border-b border-ink/70 pb-0.5 font-serif text-[11px] font-bold uppercase tracking-[0.12em]">
              Ringkasan
            </h2>
            <p className="text-[10.5px] leading-relaxed text-ink/90">{resume.summary}</p>
          </section>
        ) : null;
      case "experience":
        return resume.experience.length ? (
          <section key={id} className="mb-4">
            <h2 className="mb-1.5 border-b border-ink/70 pb-0.5 font-serif text-[11px] font-bold uppercase tracking-[0.12em]">
              Pengalaman Kerja
            </h2>
            <div className="space-y-2.5">
              {resume.experience.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between">
                    <p className="text-[11px] font-bold">
                      {exp.role}
                      {exp.company && <span className="font-normal"> · {exp.company}</span>}
                    </p>
                    <p className="whitespace-nowrap text-[10px] text-ink/60">
                      {exp.startDate} — {exp.current ? "Sekarang" : exp.endDate}
                    </p>
                  </div>
                  {exp.location && <p className="text-[10px] italic text-ink/60">{exp.location}</p>}
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {exp.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="text-[10.5px] leading-relaxed text-ink/90">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null;
      case "education":
        return resume.education.length ? (
          <section key={id} className="mb-4">
            <h2 className="mb-1.5 border-b border-ink/70 pb-0.5 font-serif text-[11px] font-bold uppercase tracking-[0.12em]">
              Pendidikan
            </h2>
            <div className="space-y-1.5">
              {resume.education.map((edu) => (
                <div key={edu.id} className="flex items-baseline justify-between">
                  <p className="text-[11px]">
                    <span className="font-bold">{edu.school}</span>
                    {edu.degree && ` — ${edu.degree}${edu.field ? ` ${edu.field}` : ""}`}
                  </p>
                  <p className="whitespace-nowrap text-[10px] text-ink/60">
                    {edu.startDate} — {edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null;
      case "projects":
        return resume.projects.length ? (
          <section key={id} className="mb-4">
            <h2 className="mb-1.5 border-b border-ink/70 pb-0.5 font-serif text-[11px] font-bold uppercase tracking-[0.12em]">
              Proyek
            </h2>
            <div className="space-y-2">
              {resume.projects.map((p) => (
                <div key={p.id} className="break-inside-avoid">
                  <p className="text-[11px] font-bold">
                    {p.name}
                    {p.link && <span className="font-normal text-ink/60"> · {p.link}</span>}
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {p.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="text-[10.5px] leading-relaxed text-ink/90">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null;
      case "skills":
        return resume.skills.length ? (
          <section key={id} className="mb-4">
            <h2 className="mb-1.5 border-b border-ink/70 pb-0.5 font-serif text-[11px] font-bold uppercase tracking-[0.12em]">
              Keahlian
            </h2>
            <div className="space-y-1">
              {resume.skills.map((s) => (
                <p key={s.id} className="text-[10.5px] leading-relaxed">
                  <span className="font-bold">{s.label}: </span>
                  <span className="text-ink/90">{s.items}</span>
                </p>
              ))}
            </div>
          </section>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="font-serif text-ink" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
      <div className="mb-4 text-center">
        <h1 className="text-[20px] font-bold tracking-wide">{personal.fullName || "Nama Lengkap"}</h1>
        {personal.title && <p className="mt-0.5 text-[11px] text-ink/70">{personal.title}</p>}
        {contactLine && <p className="mt-1 text-[9.5px] text-ink/60">{contactLine}</p>}
      </div>
      {resume.sectionOrder.map(renderSection)}
    </div>
  );
}
