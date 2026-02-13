import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  // Ensure API key is available
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key is missing. Gemini features will be disabled or mocked.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateViralCaption = async (testimony: string): Promise<string> => {
  const client = getClient();
  if (!client) {
    return "Today, I responded to a love that never gave up on me. 🤍 If your heart needs peace, begin here.";
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Write a short, viral, emotionally intelligent social media caption (Instagram/TikTok style) 
        for a user who just had a spiritual conversion. 
        
        Their testimony: "${testimony}".
        
        Tone & Angle Requirements:
        - Avoid religious jargon or "Christianese". 
        - Focus on themes of: "Love that restores", "Peace", "Being Found", "Roses fade but this love doesn't".
        - Use emojis.
        - Keep it under 280 characters.
        - Add a soft call to action to check the link in bio.
        - Make it feel intimate, authentic, and joyful.
      `,
    });
    
    return response.text?.trim() || "Joy in Heaven today! ❤️";
  } catch (error) {
    console.error("Error generating caption:", error);
    return "Today I found peace. #GodIsLove";
  }
};