import { PDFDocument, StandardFonts, rgb, PageSizes } from 'pdf-lib';

/**
 * Create a PDF from plain text, wrapping lines to fit A4.
 */
export async function createTextPdf(text: string, outputPath: string): Promise<void> {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Courier);
    const fontSize = 10;
    const margin = 50;
    const pageWidth = PageSizes.A4[0];
    const pageHeight = PageSizes.A4[1];
    const maxWidth = pageWidth - margin * 2;
    const lineHeight = fontSize * 1.4;
    const maxLines = Math.floor((pageHeight - margin * 2) / lineHeight);

    const lines = splitIntoLines(text, maxWidth, font, fontSize);

    for (let i = 0; i < lines.length; i += maxLines) {
        const chunk = lines.slice(i, i + maxLines);
        const page = doc.addPage([pageWidth, pageHeight]);
        let y = pageHeight - margin;
        for (const line of chunk) {
            page.drawText(line, { x: margin, y, size: fontSize, font, color: rgb(0, 0, 0) });
            y -= lineHeight;
        }
    }

    const pdfBytes = await doc.save();
    await import('fs/promises').then(m => m.writeFile(outputPath, Buffer.from(pdfBytes)));
}

/**
 * Create a PDF from an image (PNG or JPEG).
 */
export async function createImagePdf(imageBuffer: Buffer, ext: string, outputPath: string): Promise<void> {
    const doc = await PDFDocument.create();
    let image;
    if (ext === 'png') {
        image = await doc.embedPng(imageBuffer);
    } else {
        image = await doc.embedJpg(imageBuffer);
    }
    const page = doc.addPage([image.width, image.height]);
    page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
    const pdfBytes = await doc.save();
    await import('fs/promises').then(m => m.writeFile(outputPath, Buffer.from(pdfBytes)));
}

/* ── helpers ── */

function splitIntoLines(text: string, maxWidth: number, font: any, fontSize: number): string[] {
    const paragraphs = text.split(/\n\n+/);
    const lines: string[] = [];

    for (const para of paragraphs) {
        const words = para.split(/\s+/);
        let line = '';
        for (const word of words) {
            const test = line ? line + ' ' + word : word;
            if (font.widthOfTextAtSize(test, fontSize) > maxWidth) {
                if (line) { lines.push(line); line = word; }
                else { lines.push(word); line = ''; }
            } else {
                line = test;
            }
        }
        if (line) lines.push(line);
        // blank line between paragraphs
        lines.push('');
    }

    return lines;
}
