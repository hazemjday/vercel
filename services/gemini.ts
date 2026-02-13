import { GoogleGenAI, Type } from "@google/genai";
import { StartupInput, AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeStartup = async (input: StartupInput): Promise<AnalysisResult> => {
  const prompt = `
    Analyze the following startup idea acting as a top-tier Venture Capitalist and Product Strategist.
    
    Startup Name: ${input.name}
    Industry: ${input.industry}
    Problem Solved: ${input.problem}
    Proposed Solution: ${input.solution}
    Target Audience: ${input.targetAudience}
    Business Model: ${input.businessModel}
    Unique Selling Proposition (USP): ${input.usp}

    Provide a strict JSON response assessing the viability and success probability.
    Be realistic, critical, but constructive.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          successPercentage: { type: Type.NUMBER, description: "Estimated probability of success (0-100)" },
          tagline: { type: Type.STRING, description: "A catchy 1-sentence slogan for this startup" },
          summary: { type: Type.STRING, description: "Executive summary of the analysis" },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key strengths" },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of potential risks or weaknesses" },
          opportunities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Market opportunities to pivot or expand" },
          metrics: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                score: { type: Type.NUMBER },
                fullMark: { type: Type.NUMBER, description: "Always 100" }
              }
            },
            description: "Scores for: Innovation, Market Size, Feasibility, Scalability, Competition"
          },
          competitors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                threatLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] }
              }
            }
          },
          personaReaction: { type: Type.STRING, description: "A simulated review from a potential customer persona" }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as AnalysisResult;
  }
  
  throw new Error("Failed to generate analysis");
};