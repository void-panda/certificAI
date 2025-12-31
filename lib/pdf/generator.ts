import { PDFDocument, rgb, StandardFonts, PageSizes } from 'pdf-lib';
import { CertificateTemplate, TemplateElement, TextProperties, ShapeProperties } from '@/types/certificate';

interface GeneratePDFOptions {
  template: CertificateTemplate;
  data: Record<string, string>;
}

export async function generateCertificatePDF(options: GeneratePDFOptions): Promise<Uint8Array> {
  const { template, data } = options;
  const { config } = template;

  // Create PDF document
  const pdfDoc = await PDFDocument.create();

  // Determine page size
  let pageSize: [number, number];
  if (config.pageSize === 'A4') {
    pageSize = config.orientation === 'landscape'
      ? [PageSizes.A4[1], PageSizes.A4[0]]
      : PageSizes.A4;
  } else if (config.pageSize === 'Letter') {
    pageSize = config.orientation === 'landscape'
      ? [PageSizes.Letter[1], PageSizes.Letter[0]]
      : PageSizes.Letter;
  } else {
    pageSize = [config.customSize?.width || 792, config.customSize?.height || 612];
  }

  const page = pdfDoc.addPage(pageSize);
  const { width, height } = page.getSize();

  // Draw background
  await drawBackground(page, config.background, pdfDoc);

  // Embed fonts
  const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const timesRomanBoldFont = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBoldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Draw elements
  for (const element of config.elements) {
    await drawElement(page, element, data, {
      timesRomanFont,
      timesRomanBoldFont,
      helveticaFont,
      helveticaBoldFont,
    });
  }

  // Serialize PDF to bytes
  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

async function drawBackground(page: any, background: any, pdfDoc: PDFDocument) {
  const { width, height } = page.getSize();

  if (background.type === 'color' && background.color) {
    const color = hexToRgb(background.color);
    page.drawRectangle({
      x: 0,
      y: 0,
      width,
      height,
      color: rgb(color.r, color.g, color.b),
    });
  } else if (background.type === 'gradient' && background.gradient) {
    // Simple gradient approximation using rectangles
    const { colors } = background.gradient;
    const steps = 100;
    const stepHeight = height / steps;

    for (let i = 0; i < steps; i++) {
      const ratio = i / steps;
      const color1 = hexToRgb(colors[0]);
      const color2 = hexToRgb(colors[1]);

      const r = color1.r + (color2.r - color1.r) * ratio;
      const g = color1.g + (color2.g - color1.g) * ratio;
      const b = color1.b + (color2.b - color1.b) * ratio;

      page.drawRectangle({
        x: 0,
        y: height - (i + 1) * stepHeight,
        width,
        height: stepHeight,
        color: rgb(r, g, b),
      });
    }
  }
}

async function drawElement(
  page: any,
  element: TemplateElement,
  data: Record<string, string>,
  fonts: any
) {
  const { type, position, size, properties } = element;

  if (type === 'text') {
    const textProps = properties as TextProperties;
    let content = textProps.content;

    // Replace variables
    if (element.isVariable && element.variableName) {
      content = data[element.variableName] || textProps.content;
    }

    // Replace all {{variable}} patterns
    content = content.replace(/\{\{(\w+)\}\}/g, (match, varName) => {
      return data[varName] || match;
    });

    const color = hexToRgb(textProps.color);

    // Select font based on fontFamily and fontWeight
    let font = fonts.helveticaFont;
    if (textProps.fontFamily?.includes('Times')) {
      font = textProps.fontWeight === 'bold' ? fonts.timesRomanBoldFont : fonts.timesRomanFont;
    } else {
      font = textProps.fontWeight === 'bold' ? fonts.helveticaBoldFont : fonts.helveticaFont;
    }

    const textWidth = font.widthOfTextAtSize(content, textProps.fontSize);
    let drawX = position.x;

    if (textProps.textAlign === 'center') {
      drawX = position.x - textWidth / 2;
    } else if (textProps.textAlign === 'right') {
      drawX = position.x - textWidth;
    }

    page.drawText(content, {
      x: drawX,
      y: page.getSize().height - position.y - textProps.fontSize,
      size: textProps.fontSize,
      font,
      color: rgb(color.r, color.g, color.b),
    });
  } else if (type === 'shape') {
    const shapeProps = properties as ShapeProperties;

    if (shapeProps.shapeType === 'rectangle') {
      const fillColor = shapeProps.fillColor ? hexToRgb(shapeProps.fillColor) : undefined;
      const strokeColor = shapeProps.strokeColor ? hexToRgb(shapeProps.strokeColor) : undefined;

      page.drawRectangle({
        x: position.x,
        y: page.getSize().height - position.y - size.height,
        width: size.width,
        height: size.height,
        color: fillColor ? rgb(fillColor.r, fillColor.g, fillColor.b) : undefined,
        borderColor: strokeColor ? rgb(strokeColor.r, strokeColor.g, strokeColor.b) : undefined,
        borderWidth: shapeProps.strokeWidth || 0,
        opacity: element.opacity || 1,
      });
    } else if (shapeProps.shapeType === 'circle') {
      const fillColor = shapeProps.fillColor ? hexToRgb(shapeProps.fillColor) : undefined;
      const strokeColor = shapeProps.strokeColor ? hexToRgb(shapeProps.strokeColor) : undefined;

      page.drawCircle({
        x: position.x + size.width / 2,
        y: page.getSize().height - position.y - size.height / 2,
        size: size.width / 2,
        color: fillColor ? rgb(fillColor.r, fillColor.g, fillColor.b) : undefined,
        borderColor: strokeColor ? rgb(strokeColor.r, strokeColor.g, strokeColor.b) : undefined,
        borderWidth: shapeProps.strokeWidth || 0,
        opacity: element.opacity || 1,
      });
    }
  } else if (type === 'image') {
    const imageProps = properties as any;
    if (imageProps.imageUrl) {
      try {
        let image;
        if (imageProps.imageUrl.startsWith('data:image')) {
          const base64Data = imageProps.imageUrl.split(',')[1];
          const imageBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));

          if (imageProps.imageUrl.includes('image/png')) {
            image = await page.doc.embedPng(imageBytes);
          } else {
            image = await page.doc.embedJpg(imageBytes);
          }
        } else {
          // Attempt to fetch if it's a URL (node environment might need global fetch or similar)
          // For browser, this works if URL is accessible
          const response = await fetch(imageProps.imageUrl);
          const imageBytes = await response.arrayBuffer();

          if (imageProps.imageUrl.endsWith('.png')) {
            image = await page.doc.embedPng(new Uint8Array(imageBytes));
          } else {
            image = await page.doc.embedJpg(new Uint8Array(imageBytes));
          }
        }

        if (image) {
          page.drawImage(image, {
            x: position.x,
            y: page.getSize().height - position.y - size.height,
            width: size.width,
            height: size.height,
            opacity: element.opacity || 1,
          });
        }
      } catch (err) {
        console.error('Failed to embed image:', err);
      }
    }
  }
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0, g: 0, b: 0 };
}

export function downloadPDF(pdfBytes: Uint8Array, filename: string) {
  const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
