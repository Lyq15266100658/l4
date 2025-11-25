import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
// We add a safety check here. If process.env.API_KEY is missing (e.g. not set in Vercel yet),
// we fall back to a placeholder to prevent the app from crashing on load.
const apiKey = process.env.API_KEY || "MISSING_KEY";
const ai = new GoogleGenAI({ apiKey: apiKey });

export const polishJournalEntry = async (text: string): Promise<string> => {
  if (!text || text.length < 5) return text;
  if (apiKey === "MISSING_KEY") {
      console.warn("API Key is missing. Skipping AI polish.");
      return text;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a romantic and helpful editor for a couple's journal. 
      Please rewrite the following diary entry to make it sound slightly more warm, articulate, and memorable, 
      while keeping the original meaning and tone intact. Keep it concise.
      
      Entry: "${text}"`,
    });
    
    return response.text?.trim() || text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return text; // Return original text on error
  }
};

export const suggestTags = async (text: string): Promise<string[]> => {
    if (!text) return [];
    if (apiKey === "MISSING_KEY") return ["📝 Note"];

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Analyze this diary entry and provide 3 short, emoji-based tags (e.g., "❤️ Date Night", "🍕 Pizza"). Return ONLY the tags separated by commas.
            
            Entry: "${text}"`
        });
        const tagString = response.text || "";
        return tagString.split(',').map(t => t.trim()).slice(0, 3);
    } catch (e) {
        return ["📝 Note"];
    }
};

export const generateLoveNote = async (names: string): Promise<string> => {
    if (apiKey === "MISSING_KEY") {
        return "请在设置中配置 API Key 以获取 AI 情话。";
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Generate a very short, sweet, and romantic sentence (in Chinese) for a couple named ${names}. 
            It should be warm and suitable for a daily notification. Just the sentence, no quotes.`
        });
        return response.text?.trim() || "今天也要开开心心的！爱你们！";
    } catch (e) {
        return "只要有你在，每天都是好天气。";
    }
};