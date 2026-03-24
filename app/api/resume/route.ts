import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { resume } from "@/data/resume";

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN_X = 36;
const TOP_MARGIN = 40;
const BOTTOM_MARGIN = 30;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const SECTION_GAP = 12;
const BODY_SIZE = 9;
const SMALL_SIZE = 8;
const META_SIZE = 7.5;
const LINE_GAP = 2;

type PdfContext = {
  doc: PDFDocument;
  page: PDFPage;
  y: number;
  regular: PDFFont;
  bold: PDFFont;
};

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number) {
  const paragraphs = text.split("\n");
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);

    if (words.length === 0) {
      lines.push("");
      continue;
    }

    let currentLine = words[0];

    for (let index = 1; index < words.length; index += 1) {
      const nextLine = `${currentLine} ${words[index]}`;

      if (font.widthOfTextAtSize(nextLine, size) <= maxWidth) {
        currentLine = nextLine;
      } else {
        lines.push(currentLine);
        currentLine = words[index];
      }
    }

    lines.push(currentLine);
  }

  return lines;
}

function ensureSpace(ctx: PdfContext, requiredHeight: number) {
  if (ctx.y - requiredHeight >= BOTTOM_MARGIN) {
    return ctx;
  }

  ctx.page = ctx.doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  ctx.y = PAGE_HEIGHT - TOP_MARGIN;
  return ctx;
}

function drawLines(
  ctx: PdfContext,
  lines: string[],
  options: { size?: number; lineHeight?: number; x?: number; color?: ReturnType<typeof rgb> } = {},
) {
  const size = options.size ?? BODY_SIZE;
  const lineHeight = options.lineHeight ?? size + LINE_GAP;
  const x = options.x ?? MARGIN_X;
  const color = options.color ?? rgb(0.16, 0.18, 0.21);

  ensureSpace(ctx, lines.length * lineHeight);

  for (const line of lines) {
    ctx.page.drawText(line, {
      x,
      y: ctx.y,
      size,
      font: ctx.regular,
      color,
    });
    ctx.y -= lineHeight;
  }

  return ctx;
}

function drawBulletList(ctx: PdfContext, items: string[]) {
  for (const item of items) {
    const bulletX = MARGIN_X + 8;
    const textX = MARGIN_X + 20;
    const lines = wrapText(item, ctx.regular, BODY_SIZE, CONTENT_WIDTH - 20);
    const blockHeight = lines.length * (BODY_SIZE + LINE_GAP);

    ensureSpace(ctx, blockHeight);
    ctx.page.drawText("•", {
      x: bulletX,
      y: ctx.y,
      size: BODY_SIZE,
      font: ctx.bold,
      color: rgb(0.18, 0.2, 0.24),
    });
    drawLines(ctx, lines, { x: textX });
    ctx.y -= 2;
  }

  return ctx;
}

function drawSectionTitle(ctx: PdfContext, title: string) {
  ensureSpace(ctx, 18);
  ctx.page.drawText(title.toUpperCase(), {
    x: MARGIN_X,
    y: ctx.y,
    size: SMALL_SIZE,
    font: ctx.bold,
    color: rgb(0.36, 0.41, 0.47),
  });
  ctx.y -= 12;
  ctx.page.drawLine({
    start: { x: MARGIN_X, y: ctx.y },
    end: { x: PAGE_WIDTH - MARGIN_X, y: ctx.y },
    thickness: 0.8,
    color: rgb(0.84, 0.84, 0.84),
  });
  ctx.y -= 14;
}

export async function GET() {
  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const ctx: PdfContext = {
    doc,
    page: doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]),
    y: PAGE_HEIGHT - TOP_MARGIN,
    regular,
    bold,
  };

  ctx.page.drawText(resume.name, {
    x: MARGIN_X,
    y: ctx.y,
    size: 21,
    font: bold,
    color: rgb(0.08, 0.08, 0.1),
  });
  ctx.y -= 22;

  ctx.page.drawText(resume.title, {
    x: MARGIN_X,
    y: ctx.y,
    size: 11,
    font: regular,
    color: rgb(0.27, 0.31, 0.36),
  });
  ctx.y -= 14;

  const contactLine = [
    resume.contact.location,
    resume.contact.email,
    resume.contact.phone,
    resume.contact.linkedin,
  ].join("  |  ");

  drawLines(ctx, wrapText(contactLine, regular, META_SIZE, CONTENT_WIDTH), {
    size: META_SIZE,
    lineHeight: META_SIZE + 2,
    color: rgb(0.35, 0.38, 0.43),
  });

  ctx.y -= 4;
  ctx.page.drawLine({
    start: { x: MARGIN_X, y: ctx.y },
    end: { x: PAGE_WIDTH - MARGIN_X, y: ctx.y },
    thickness: 1,
    color: rgb(0.84, 0.84, 0.84),
  });
  ctx.y -= 12;

  if (resume.summary.print) {
    drawSectionTitle(ctx, "Summary");
    drawLines(ctx, wrapText(resume.summary.text, regular, BODY_SIZE, CONTENT_WIDTH), {
      lineHeight: BODY_SIZE + 3,
    });
    ctx.y -= SECTION_GAP - 4;
  }

  if (resume.skills.print) {
    drawSectionTitle(ctx, "Technical Skills");
    for (const skill of resume.skills.items.filter((item) => item.print)) {
      const label = `${skill.category}: `;
      const labelWidth = bold.widthOfTextAtSize(label, BODY_SIZE);
      const itemLines = wrapText(skill.items, regular, BODY_SIZE, CONTENT_WIDTH - labelWidth);

      ensureSpace(ctx, itemLines.length * (BODY_SIZE + 2));
      ctx.page.drawText(label, {
        x: MARGIN_X,
        y: ctx.y,
        size: BODY_SIZE,
        font: bold,
        color: rgb(0.16, 0.18, 0.21),
      });
      drawLines(ctx, itemLines, { x: MARGIN_X + labelWidth, lineHeight: BODY_SIZE + 2 });
    }
    ctx.y -= SECTION_GAP - 4;
  }

  if (resume.experience.print) {
    drawSectionTitle(ctx, "Professional Experience");
    for (const company of resume.experience.items.filter((item) => item.print)) {
      ensureSpace(ctx, 22);
      ctx.page.drawText(company.company, {
        x: MARGIN_X,
        y: ctx.y,
        size: 10,
        font: bold,
        color: rgb(0.09, 0.11, 0.14),
      });
      const companyMeta = `${company.totalDates} | ${company.location}`;
      const metaWidth = regular.widthOfTextAtSize(companyMeta, SMALL_SIZE);
      ctx.page.drawText(companyMeta, {
        x: PAGE_WIDTH - MARGIN_X - metaWidth,
        y: ctx.y + 1,
        size: SMALL_SIZE,
        font: regular,
        color: rgb(0.4, 0.44, 0.49),
      });
      ctx.y -= 12;

      for (const role of company.roles.filter((item) => item.print)) {
        ensureSpace(ctx, 20);
        ctx.page.drawText(role.title, {
          x: MARGIN_X,
          y: ctx.y,
          size: BODY_SIZE,
          font: bold,
          color: rgb(0.17, 0.2, 0.24),
        });
        const roleDatesWidth = regular.widthOfTextAtSize(role.dates, SMALL_SIZE);
        ctx.page.drawText(role.dates, {
          x: PAGE_WIDTH - MARGIN_X - roleDatesWidth,
          y: ctx.y + 1,
          size: SMALL_SIZE,
          font: regular,
          color: rgb(0.4, 0.44, 0.49),
        });
        ctx.y -= 11;

        if (role.stack) {
          drawLines(ctx, wrapText(role.stack, regular, SMALL_SIZE, CONTENT_WIDTH), {
            size: SMALL_SIZE,
            lineHeight: SMALL_SIZE + 2,
            color: rgb(0.38, 0.42, 0.47),
          });
        }

        drawBulletList(
          ctx,
          role.bullets.filter((bullet) => bullet.print).map((bullet) => bullet.text),
        );
        ctx.y -= 4;
      }

      ctx.y -= 2;
    }
  }

  if (resume.projects.print) {
    const featuredProjects = resume.projects.items.filter(
      (project) => project.print && project.featured,
    );

    if (featuredProjects.length > 0) {
      drawSectionTitle(ctx, "Featured Projects");
      for (const project of featuredProjects) {
        ensureSpace(ctx, 20);
        ctx.page.drawText(project.name, {
          x: MARGIN_X,
          y: ctx.y,
          size: BODY_SIZE,
          font: bold,
          color: rgb(0.09, 0.11, 0.14),
        });
        ctx.y -= 11;

        if (project.tags) {
          drawLines(ctx, wrapText(project.tags, regular, SMALL_SIZE, CONTENT_WIDTH), {
            size: SMALL_SIZE,
            lineHeight: SMALL_SIZE + 2,
            color: rgb(0.38, 0.42, 0.47),
          });
        }

        drawBulletList(
          ctx,
          project.bullets.filter((bullet) => bullet.print).map((bullet) => bullet.text),
        );
        ctx.y -= 4;
      }
    }
  }

  if (resume.education.print) {
    drawSectionTitle(ctx, "Education");
    for (const item of resume.education.items.filter((entry) => entry.print)) {
      ensureSpace(ctx, 18);
      ctx.page.drawText(item.degree, {
        x: MARGIN_X,
        y: ctx.y,
        size: BODY_SIZE,
        font: bold,
        color: rgb(0.09, 0.11, 0.14),
      });
      const dateWidth = regular.widthOfTextAtSize(item.dates, SMALL_SIZE);
      ctx.page.drawText(item.dates, {
        x: PAGE_WIDTH - MARGIN_X - dateWidth,
        y: ctx.y + 1,
        size: SMALL_SIZE,
        font: regular,
        color: rgb(0.4, 0.44, 0.49),
      });
      ctx.y -= 11;
      drawLines(ctx, wrapText(`${item.institution} | ${item.grade}`, regular, BODY_SIZE, CONTENT_WIDTH));
      ctx.y -= 4;
    }
  }

  if (resume.certifications.print) {
    drawSectionTitle(ctx, "Certifications");
    drawBulletList(
      ctx,
      resume.certifications.items.filter((item) => item.print).map((item) => item.text),
    );
  }

  const pdfBytes = await doc.save();

  return new NextResponse(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Mayur_Subhash_Ghadi_Resume.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
