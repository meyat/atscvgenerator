import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  BorderStyle,
} from "docx";
import { ResumeData, SectionId } from "@/types/resume";

const NAVY = "1F3A5F";
const INK = "1C2321";
const MUTED = "5A6068";

function contactLine(resume: ResumeData): string {
  return [
    resume.personal.location,
    resume.personal.email,
    resume.personal.phone,
    resume.personal.linkedin,
    resume.personal.website,
  ]
    .filter(Boolean)
    .join("   |   ");
}

function sectionHeading(text: string): Paragraph {
  return new Paragraph({
    spacing: { before: 240, after: 100 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: NAVY, space: 2 },
    },
    children: [
      new TextRun({
        text: text.toUpperCase(),
        bold: true,
        size: 20,
        color: NAVY,
        font: "Calibri",
      }),
    ],
  });
}

function bulletParagraph(text: string): Paragraph {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children: [new TextRun({ text, size: 21, color: INK, font: "Calibri" })],
  });
}

export async function generateResumeDocx(resume: ResumeData): Promise<Blob> {
  const children: Paragraph[] = [];

  // Header — name, title, contact
  children.push(
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: resume.personal.fullName || "Nama Lengkap",
          bold: true,
          size: 40,
          color: NAVY,
          font: "Calibri",
        }),
      ],
    })
  );

  if (resume.personal.title) {
    children.push(
      new Paragraph({
        spacing: { after: 60 },
        children: [
          new TextRun({
            text: resume.personal.title,
            size: 22,
            bold: true,
            color: "C4423E",
            font: "Calibri",
          }),
        ],
      })
    );
  }

  const contact = contactLine(resume);
  if (contact) {
    children.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: contact, size: 18, color: MUTED, font: "Calibri" })],
      })
    );
  }

  const renderSection = (id: SectionId) => {
    switch (id) {
      case "summary":
        if (!resume.summary) return;
        children.push(sectionHeading("Ringkasan"));
        children.push(
          new Paragraph({
            spacing: { after: 120 },
            children: [new TextRun({ text: resume.summary, size: 21, color: INK, font: "Calibri" })],
          })
        );
        return;

      case "experience":
        if (!resume.experience.length) return;
        children.push(sectionHeading("Pengalaman Kerja"));
        resume.experience.forEach((exp) => {
          children.push(
            new Paragraph({
              spacing: { before: 100, after: 20 },
              children: [
                new TextRun({ text: exp.role, bold: true, size: 22, color: INK, font: "Calibri" }),
                new TextRun({
                  text: exp.company ? `  —  ${exp.company}` : "",
                  size: 22,
                  color: MUTED,
                  font: "Calibri",
                }),
                new TextRun({
                  text: `\t${exp.startDate} – ${exp.current ? "Sekarang" : exp.endDate}`,
                  size: 18,
                  color: MUTED,
                  italics: true,
                  font: "Calibri",
                }),
              ],
            })
          );
          if (exp.location) {
            children.push(
              new Paragraph({
                spacing: { after: 60 },
                children: [
                  new TextRun({ text: exp.location, size: 18, italics: true, color: MUTED, font: "Calibri" }),
                ],
              })
            );
          }
          exp.bullets.filter(Boolean).forEach((b) => children.push(bulletParagraph(b)));
        });
        return;

      case "education":
        if (!resume.education.length) return;
        children.push(sectionHeading("Pendidikan"));
        resume.education.forEach((edu) => {
          children.push(
            new Paragraph({
              spacing: { after: 80 },
              children: [
                new TextRun({ text: edu.school, bold: true, size: 21, color: INK, font: "Calibri" }),
                new TextRun({
                  text: edu.degree ? `  —  ${edu.degree}${edu.field ? " " + edu.field : ""}` : "",
                  size: 21,
                  color: MUTED,
                  font: "Calibri",
                }),
                new TextRun({
                  text: `\t${edu.startDate} – ${edu.endDate}`,
                  size: 18,
                  color: MUTED,
                  italics: true,
                  font: "Calibri",
                }),
              ],
            })
          );
        });
        return;

      case "projects":
        if (!resume.projects.length) return;
        children.push(sectionHeading("Proyek"));
        resume.projects.forEach((p) => {
          children.push(
            new Paragraph({
              spacing: { before: 100, after: 20 },
              children: [
                new TextRun({ text: p.name, bold: true, size: 21, color: INK, font: "Calibri" }),
                new TextRun({
                  text: p.link ? `  —  ${p.link}` : "",
                  size: 18,
                  color: MUTED,
                  font: "Calibri",
                }),
              ],
            })
          );
          p.bullets.filter(Boolean).forEach((b) => children.push(bulletParagraph(b)));
        });
        return;

      case "skills":
        if (!resume.skills.length) return;
        children.push(sectionHeading("Keahlian"));
        resume.skills.forEach((s) => {
          children.push(
            new Paragraph({
              spacing: { after: 60 },
              children: [
                new TextRun({ text: `${s.label}: `, bold: true, size: 21, color: INK, font: "Calibri" }),
                new TextRun({ text: s.items, size: 21, color: INK, font: "Calibri" }),
              ],
            })
          );
        });
        return;
    }
  };

  resume.sectionOrder.forEach(renderSection);

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, bottom: 720, left: 900, right: 900 },
          },
        },
        children,
      },
    ],
  });

  return Packer.toBlob(doc);
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
