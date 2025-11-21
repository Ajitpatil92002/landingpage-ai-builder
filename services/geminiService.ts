import { GoogleGenAI } from "@google/genai";
import { LandingPageData } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateLandingPageStream = async function* (prompt: string, currentData?: LandingPageData) {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const systemInstruction = `You are a world-class Frontend Engineer and UI/UX Designer.
  Your task is to generate a single, complete, production-ready HTML file for a landing page based on the user's request.
  
  Rules:
  1. Return ONLY raw HTML code. Do not use markdown code blocks (e.g., \`\`\`html). Do not add explanations.
  2. The HTML must be a single file containing:
     - All necessary CSS styles (use Tailwind CSS via CDN: <script src="https://cdn.tailwindcss.com"></script>).
     - All necessary JavaScript (embedded in <script> tags at the end of the body).
     - Meaningful, marketing-oriented content.
  3. Design requirements:
     - Modern, clean, and responsive layout.
     - Use 'Inter' font from Google Fonts.
     - Use https://picsum.photos/ for placeholder images.
     - Use FontAwesome (via CDN) or SVG icons for icons.
     - Dark mode or Light mode should be based on the user's request (default to dark mode if unspecified).
  4. If 'Current HTML' is provided, modify it according to the 'User Request'.
  `;

  const userContent = currentData 
    ? `User Request: "${prompt}"\n\nCurrent HTML Code:\n${currentData.html}`
    : `Create a complete, single-file HTML landing page based on: "${prompt}". Make it look amazing.`;

  try {
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-3-pro-preview',
      contents: userContent,
      config: {
        systemInstruction: systemInstruction
      }
    });

    let accumulatedText = '';

    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) {
        accumulatedText += text;
        // Clean up potential markdown if the model slips up, though system prompt forbids it.
        const cleanText = accumulatedText.replace(/```html/g, '').replace(/```/g, '');
        yield { html: cleanText };
      }
    }

  } catch (error) {
    console.error("Error generating landing page stream:", error);
    throw error;
  }
};

// Kept for backward compatibility if needed
export const generateLandingPage = async (prompt: string, currentData?: LandingPageData): Promise<LandingPageData> => {
  const generator = generateLandingPageStream(prompt, currentData);
  let lastData: LandingPageData | null = null;
  for await (const data of generator) {
    lastData = data;
  }
  if (!lastData) throw new Error("No data generated");
  return lastData;
};
