import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { PDFDocument, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { getCvPreview } from "./cv-preview.service";

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);

export const exportCvPdf = async (userId: string, cvId: string): Promise<Buffer> => {
  const cv = await getCvPreview(userId, cvId);

  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);

  const fontBytes = await readFile(resolve(process.cwd(), "assets/fonts/arial.ttf"));

  const regularFont = await pdf.embedFont(fontBytes);
  const boldFont = regularFont;

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 50;
  const fontSize = 10;

  const getLineHeight = (size: number) => size * 1.4;

  let page = pdf.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  const addPageIfNeeded = (requiredHeight = getLineHeight(fontSize)) => {
    if (y - requiredHeight < margin) {
      page = pdf.addPage([pageWidth, pageHeight]);
      y = pageHeight - margin;
    }
  };

  const addText = (text: string, bold = false, size = fontSize) => {
    const font = bold ? boldFont : regularFont;
    const maxWidth = pageWidth - margin * 2;
    const lineHeight = getLineHeight(size);
    const words = text.split(/\s+/);
    let line = "";

    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;

      if (font.widthOfTextAtSize(candidate, size) > maxWidth && line) {
        addPageIfNeeded(lineHeight);

        page.drawText(line, {
          x: margin,
          y,
          size,
          font,
          color: rgb(0.15, 0.15, 0.15),
        });

        y -= lineHeight;
        line = word;
      } else {
        line = candidate;
      }
    }

    if (line) {
      addPageIfNeeded(lineHeight);

      page.drawText(line, {
        x: margin,
        y,
        size,
        font,
        color: rgb(0.15, 0.15, 0.15),
      });

      y -= lineHeight;
    }
  };

  const addSection = (title: string) => {
    const sectionTitleLineHeight = getLineHeight(13);
    const contentLineHeight = getLineHeight(fontSize);

    addPageIfNeeded(10 + sectionTitleLineHeight + 5 + contentLineHeight);

    y -= 10;
    addText(title, true, 13);
    y -= 5;
  };

  const profile = cv.user.profile;

  addText([profile?.first_name, profile?.last_name].filter(Boolean).join(" ") || "CV", true, 22);
  addText(cv.user.email);
  addText(cv.name, true, 16);

  if (cv.education) {
    addSection("Education");
    addText(cv.education);
  }

  if (cv.description) {
    addSection("About");
    addText(cv.description);
  }

  if (cv.skills.length > 0) {
    addSection("Skills");

    for (const skill of cv.skills) {
      addText(`${skill.name} — ${skill.mastery || "Not specified"}`);
    }
  }

  if (cv.languages.length > 0) {
    addSection("Languages");

    for (const language of cv.languages) {
      addText(`${language.name} — ${language.proficiency}`);
    }
  }

  if (cv.projects.length > 0) {
    addSection("Projects");

    for (const project of cv.projects) {
      addText(project.name, true);
      addText(project.domain);
      addText(project.description);

      addText(
        `${formatDate(project.start_date)} — ${
          project.end_date ? formatDate(project.end_date) : "Present"
        }`,
      );

      y -= 5;
    }
  }

  const pdfBytes = await pdf.save();

  return Buffer.from(pdfBytes);
};
