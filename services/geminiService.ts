
import { GoogleGenAI, Type } from "@google/genai";
import { CareerAssessment } from "../types";

/**
 * Factory function to get a fresh Gemini client.
 * Always uses process.env.API_KEY directly to ensure we use the latest injected key.
 */
export const getGeminiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is not configured. Please check your environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeCareer = async (answers: string): Promise<CareerAssessment> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on these career interests: "${answers}", recommend a vocational path.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          careerPath: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          skillsNeeded: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          description: { type: Type.STRING }
        },
        required: ["careerPath", "confidence", "skillsNeeded", "description"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const analyzeResume = async (base64Image: string): Promise<string> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: "image/jpeg" } },
        { text: "Analyze this resume/profile screenshot. Provide 3 actionable improvements for a competitive job market." }
      ]
    }
  });
  return response.text || "No feedback generated.";
};
