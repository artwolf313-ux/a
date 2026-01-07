
import { GoogleGenAI } from "@google/genai";

export const analyzeStreamMetadata = async (title: string, description: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this YouTube stream metadata and determine if it's a priority for recording. 
      Title: ${title}
      Description: ${description}
      Return a JSON with: 
      - importance (1-10)
      - category (gaming, talkshow, tutorial, other)
      - isLikelyMembershipOnly (boolean)
      - summary (short sentence)`,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
};
