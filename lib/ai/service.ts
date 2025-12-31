import { GoogleGenerativeAI } from '@google/generative-ai';
import { TemplateConfig, BackgroundConfig } from '@/types/certificate';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

export interface AITemplateRequest {
  prompt: string;
  category?: string;
}

export async function generateTemplate(request: AITemplateRequest): Promise<TemplateConfig> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const systemPrompt = `You are a professional certificate template designer. Generate a certificate template configuration based on the user's request.

IMPORTANT: You must respond with ONLY valid JSON, no markdown formatting, no code blocks, no explanations.

The JSON should follow this exact structure:
{
  "pageSize": "A4" | "Letter",
  "orientation": "landscape" | "portrait",
  "background": {
    "type": "gradient",
    "gradient": {
      "type": "linear",
      "colors": ["#hexcolor1", "#hexcolor2"],
      "angle": 135
    }
  },
  "elements": [
    {
      "id": "unique-id",
      "type": "text",
      "position": { "x": 0, "y": 0 },
      "size": { "width": 100, "height": 50 },
      "properties": {
        "content": "Text content or {{variableName}}",
        "fontSize": 48,
        "fontFamily": "Arial",
        "color": "#000000",
        "fontWeight": "bold",
        "textAlign": "center"
      },
      "isVariable": true,
      "variableName": "recipientName"
    }
  ]
}

Guidelines:
- Use professional color schemes
- Include these common variables: {{recipientName}}, {{date}}, {{courseName}}, {{instructorName}}
- Position coordinates are in points (A4 landscape: 842x595, portrait: 595x842)
- Include decorative elements (shapes, borders) for visual appeal
- Make it professional and suitable for certificates

User request: ${request.prompt}
Category: ${request.category || 'general'}`;

  try {
    const result = await model.generateContent(systemPrompt);
    const response = result.response;
    const text = response.text();

    // Clean up response - remove markdown code blocks if present
    let cleanedText = text.trim();
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/```\n?/g, '');
    }

    const templateConfig: TemplateConfig = JSON.parse(cleanedText);

    // Validate basic structure
    if (!templateConfig.pageSize || !templateConfig.orientation || !templateConfig.elements) {
      throw new Error('Invalid template structure from AI');
    }

    return templateConfig;
  } catch (error) {
    console.error('AI generation error:', error);
    throw new Error('Failed to generate template. Please try again with a different description.');
  }
}

export async function improveTemplate(
  currentConfig: TemplateConfig,
  feedback: string
): Promise<TemplateConfig> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `Improve this certificate template based on user feedback.

Current template:
${JSON.stringify(currentConfig, null, 2)}

User feedback: ${feedback}

Respond with ONLY the improved template JSON, no markdown, no explanations.`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    let text = response.text().trim();

    if (text.startsWith('```json')) {
      text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (text.startsWith('```')) {
      text = text.replace(/```\n?/g, '');
    }

    return JSON.parse(text);
  } catch (error) {
    console.error('Template improvement error:', error);
    throw new Error('Failed to improve template');
  }
}
