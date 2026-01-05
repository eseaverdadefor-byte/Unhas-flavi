
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDesignSuggestion = async (occasion: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Sugira um design de unhas elegante para a seguinte ocasião: "${occasion}". 
      Dê dicas de cores, acabamentos (fosco, brilho, glitter) e possíveis decorações. 
      Seja criativa e encorajadora. Responda em português de forma concisa.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini suggestion:", error);
    return "Não foi possível carregar uma sugestão no momento. Que tal um clássico 'Renda' ou um 'Vermelho' vibrante?";
  }
};
