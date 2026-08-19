import { ResumeData } from "@/types/resume";

export function ModernTemplate({ resume }: { resume: ResumeData }) {
  const { personal } = resume;
  const contactBits = [personal.email, personal.phone, personal.location, personal.linkedin, personal.website].filter(
    Boolean
  );

  const Heading = ({ children }: { children: string }) => (
    <h2 className="mb-2 flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy-600">
      <span className="h-[3px] w-[3px] rounded-full bg-stamp" />
      {children}
    </h2>
  );

  const renderSection = (id: string) => {
    switch (id) {
      case "summary":
        return resume.summary ? (
          <section key={id} className="mb-4">
            <Heading>Ringkasan</Heading>
            <p className="text-[10.5px] leading-relaxed text-ink/85">{resume.summary}</p>
          </section>
        ) : null;
      case "experience":
        return resume.experience.length ? (
          <section key={id} className="mb-4">
            <Heading>Pengalaman Kerja</Heading>
            <div className="space-y-3">
              {resume.experience.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between">
                    <p className="text-[11.5px] font-semibold text-ink">{exp.role}</p>
                    <p className="whitespace-nowrap font-mono text-[9px] text-navy-400">
                      {exp.startDate} — {exp.current ? "Sekarang" : exp.endDate}
                    </p>
                  </div>
                  <p className="text-[10px] font-medium text-navy-400">
                    {exp.company}
                    {exp.location && ` · ${exp.location}`}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {exp.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="flex gap-2 text-[10.5px] leading-relaxed text-ink/85">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-navy-400" />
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
            <Heading>Pendidikan</Heading>
            <div className="space-y-1.5">
              {resume.education.map((edu) => (
                <div key={edu.id} className="flex items-baseline justify-between">
                  <p className="text-[11px] font-semibold text-ink">
                    {edu.school}
                    {edu.degree && (
                      <span className="font-normal text-ink/70">
                        {" "}
                        — {edu.degree}
                        {edu.field ? ` ${edu.field}` : ""}
                      </span>
                    )}
                  </p>
                  <p className="whitespace-nowrap font-mono text-[9px] text-navy-400">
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
            <Heading>Proyek</Heading>
            <div className="space-y-2.5">
              {resume.projects.map((p) => (
                <div key={p.id} className="break-inside-avoid">
                  <p className="text-[11px] font-semibold text-ink">
                    {p.name}
                    {p.link && <span className="font-normal text-navy-400"> · {p.link}</span>}
                  </p>
                  <ul className="mt-1 space-y-1">
                    {p.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="flex gap-2 text-[10.5px] leading-relaxed text-ink/85">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-navy-400" />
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
            <Heading>Keahlian</Heading>
            <div className="flex flex-wrap gap-x-6 gap-y-1.5">
              {resume.skills.map((s) => (
                <p key={s.id} className="text-[10.5px] leading-relaxed">
                  <span className="font-semibold text-ink">{s.label}: </span>
                  <span className="text-ink/80">{s.items}</span>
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
    <div className="font-body text-ink">
      <div className="mb-5 border-b-2 border-navy-600 pb-3">
        <h1 className="font-display text-[22px] font-semibold text-navy-700">
          {personal.fullName || "Nama Lengkap"}
        </h1>
        {personal.title && <p className="mt-0.5 text-[11px] font-medium text-stamp">{personal.title}</p>}
        {contactBits.length > 0 && (
          <p className="mt-1.5 font-mono text-[9px] text-ink/55">{contactBits.join("   /   ")}</p>
        )}
      </div>
      {resume.sectionOrder.map(renderSection)}
    </div>
  );
}
