
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getTeamGridStream = async (userPrompt: string, onChunk: (text: string) => void) => {
  if (!API_KEY) {
    onChunk("Please provide an API key to enable AI features.");
    return;
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-3-flash-preview";

  try {
    const result = await ai.models.generateContentStream({
      model,
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      config: {
        systemInstruction: "You are 'TeamGrid AI', a professional workforce intelligence assistant. You help leaders uncover productivity bottlenecks, manual work time-sinks, and team performance trends. Your tone is data-driven, concise, and helpful. Use bullet points for lists. Focus on workplace efficiency and privacy-first monitoring. Keep responses relatively short for a chat interface.",
        temperature: 0.7,
      },
    });

    let fullText = "";
    for await (const chunk of result) {
      const chunkText = chunk.text;
      if (chunkText) {
        fullText += chunkText;
        onChunk(fullText);
      }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    onChunk("The system is currently busy analyzing team data. Please try again in a moment.");
  }
};

export const getTeamGridResponse = async (userPrompt: string) => {
  if (!API_KEY) return "Please provide an API key to enable AI features.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-3-flash-preview";

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      config: {
        systemInstruction: "You are 'TeamGrid AI', a professional workforce intelligence assistant. You help leaders uncover productivity bottlenecks, manual work time-sinks, and team performance trends. Your tone is data-driven, concise, and helpful. Use bullet points for lists. Focus on workplace efficiency and privacy-first monitoring.",
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a report right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The system is currently busy analyzing team data. Please try again in a moment.";
  }
};
