import { ResumeData } from "@/types/resume";

export function CompactTemplate({ resume }: { resume: ResumeData }) {
  const { personal } = resume;
  const contactLine = [personal.email, personal.phone, personal.location, personal.linkedin, personal.website]
    .filter(Boolean)
    .join(" | ");

  const Heading = ({ children }: { children: string }) => (
    <h2 className="mb-1 border-b border-ink/30 pb-0.5 text-[9.5px] font-bold uppercase tracking-wider text-ink">
      {children}
    </h2>
  );

  const renderSection = (id: string) => {
    switch (id) {
      case "summary":
        return resume.summary ? (
          <section key={id} className="mb-2.5">
            <Heading>Ringkasan</Heading>
            <p className="text-[9.5px] leading-snug text-ink/90">{resume.summary}</p>
          </section>
        ) : null;
      case "experience":
        return resume.experience.length ? (
          <section key={id} className="mb-2.5">
            <Heading>Pengalaman Kerja</Heading>
            <div className="space-y-1.5">
              {resume.experience.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[10px] font-bold">
                      {exp.role} <span className="font-normal text-ink/70">— {exp.company}</span>
                    </p>
                    <p className="shrink-0 whitespace-nowrap text-[8.5px] text-ink/55">
                      {exp.startDate}–{exp.current ? "Sekarang" : exp.endDate}
                    </p>
                  </div>
                  <ul className="mt-0.5 space-y-0.5 pl-3">
                    {exp.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="list-disc text-[9.5px] leading-snug text-ink/85">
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
          <section key={id} className="mb-2.5">
            <Heading>Pendidikan</Heading>
            <div className="space-y-0.5">
              {resume.education.map((edu) => (
                <div key={edu.id} className="flex items-baseline justify-between text-[9.5px]">
                  <p>
                    <span className="font-bold">{edu.school}</span>
                    {edu.degree && ` — ${edu.degree} ${edu.field}`}
                  </p>
                  <p className="whitespace-nowrap text-[8.5px] text-ink/55">
                    {edu.startDate}–{edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null;
      case "projects":
        return resume.projects.length ? (
          <section key={id} className="mb-2.5">
            <Heading>Proyek</Heading>
            <div className="space-y-1.5">
              {resume.projects.map((p) => (
                <div key={p.id} className="break-inside-avoid">
                  <p className="text-[10px] font-bold">{p.name}</p>
                  <ul className="mt-0.5 space-y-0.5 pl-3">
                    {p.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="list-disc text-[9.5px] leading-snug text-ink/85">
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
          <section key={id} className="mb-2.5">
            <Heading>Keahlian</Heading>
            <div className="space-y-0.5">
              {resume.skills.map((s) => (
                <p key={s.id} className="text-[9.5px] leading-snug">
                  <span className="font-bold">{s.label}: </span>
                  {s.items}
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
      <div className="mb-3">
        <h1 className="text-[16px] font-bold">{personal.fullName || "Nama Lengkap"}</h1>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[9px] text-ink/60">
          {personal.title && <span className="font-medium text-ink/80">{personal.title}</span>}
          {personal.title && contactLine && <span>•</span>}
          <span>{contactLine}</span>
        </div>
      </div>
      {resume.sectionOrder.map(renderSection)}
    </div>
  );
}
