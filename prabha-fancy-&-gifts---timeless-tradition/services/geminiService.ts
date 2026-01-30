
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGiftRecommendations = async (userPrompt: string): Promise<string> => {
  try {
    const productContext = PRODUCTS.map(p => 
      `${p.name} (${p.category}): ${p.description} Price: ₹${p.price}`
    ).join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an AI Shopping Assistant for "Prabha Fancy & Gifts". 
      The store sells traditional jewelry, bangles, gifts, and accessories.
      
      Here is our product catalog:
      ${productContext}

      User Query: "${userPrompt}"

      Instructions:
      1. Recommend specific products from the catalog that match the user's need.
      2. If you find a match, describe why it is perfect for their occasion.
      3. If no exact match exists, suggest the closest category.
      4. Maintain an elegant, helpful, and traditional tone.
      5. Keep it concise.`,
    });

    return response.text || "I'm sorry, I couldn't find a recommendation right now. How else can I help you?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am having trouble connecting to my knowledge base. Please try again in a moment!";
  }
};
