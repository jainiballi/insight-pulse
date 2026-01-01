
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAIVideoSummary(videoTitle: string, videoDescription: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a concise, engaging summary and "Truth Rating" for a video titled "${videoTitle}". 
      Description: ${videoDescription}. 
      Return the response in JSON format with keys: "summary" (string), "keyPoints" (array of strings), and "truthRating" (string, e.g. "Verified", "Developing", "Speculative").`,
      config: {
        responseMimeType: "application/json"
      }
    });

    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      summary: "AI analysis currently unavailable.",
      keyPoints: ["Could not fetch points"],
      truthRating: "Unknown"
    };
  }
}

export async function chatWithVideoExpert(message: string, context: string) {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are an expert analyst for the 'Insight Pulse' channel. You help viewers understand complex world events, history, and science discussed in our videos. Context of the current video: ${context}`
      }
    });
    
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "Sorry, I'm having trouble connecting to the pulse right now.";
  }
}
