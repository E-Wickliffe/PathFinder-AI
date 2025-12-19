
import { GoogleGenAI, Type } from "@google/genai";
import { CareerAssessment } from "../types";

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

export const analyzeSocialProfile = async (profileText: string): Promise<{ skills: string[], headline: string, summary: string }> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Extract professional skills and generate a concise career summary from this text: "${profileText}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          headline: { type: Type.STRING },
          summary: { type: Type.STRING }
        },
        required: ["skills", "headline", "summary"]
      }
    }
  });
  return JSON.parse(response.text || "{}");
};
