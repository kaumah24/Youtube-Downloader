
import { GoogleGenAI, Type } from "@google/genai";
import { VideoMetadata, AIAnalysis } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Correct initialization as per guidelines
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async analyzeVideo(metadata: VideoMetadata): Promise<AIAnalysis> {
    const prompt = `Analyze this YouTube video based on its metadata and provide a concise summary, key takeaways, and main topics. 
    
    Title: ${metadata.title}
    Channel: ${metadata.author}
    Description: ${metadata.description}
    
    Be insightful and professional. If the description is short, use your knowledge to infer what this video likely covers.`;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              keyTakeaways: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              topics: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["summary", "keyTakeaways", "topics"]
          }
        }
      });

      // Extract text output directly from property as per guidelines
      const result = JSON.parse(response.text || '{}');
      return result as AIAnalysis;
    } catch (error) {
      console.error("Gemini analysis failed:", error);
      throw error;
    }
  }
}
