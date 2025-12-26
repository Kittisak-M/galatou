
import { GoogleGenAI } from "@google/genai";
import { CartItem } from "../types";

// Always create a new GoogleGenAI instance right before making an API call to ensure it uses the most up-to-date API key.

export const refineProjectBrief = async (brief: string): Promise<string> => {
  if (!brief || brief.length < 10) return "Please provide a bit more detail about your project.";

  const prompt = `Act as a senior technical consultant. A potential client just sent this project brief: "${brief}". 
  Provide a professional, technical summary of what this project likely entails and suggest 2-3 specific features or tech stack considerations they might want to think about. 
  Keep the response under 100 words and very encouraging.`;

  try {
    // Instantiate SDK right before the call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Use .text property directly, not as a method call
    return response.text || "That sounds like an incredible project! We'd love to help you build it.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Great concept! Let's jump on a call to discuss the technical requirements further.";
  }
};

/**
 * Generates fun insights about items in the shopping cart using Gemini 3 Flash.
 */
export const getCartInsights = async (items: CartItem[]): Promise<string> => {
  if (items.length === 0) return "Add items to your cart to see insights!";
  
  const itemsList = items.map(i => `${i.quantity}x ${i.name}`).join(', ');
  
  try {
    // Instantiate SDK right before the call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful shopping assistant. Here is a list of items in the user's cart: ${itemsList}. Provide a short, fun, 1-sentence insight about their style or choice.`,
    });
    return response.text || "You have a great taste in products!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Your cart looks great!";
  }
};

/**
 * Generates a creative gift note based on cart items and a specified occasion.
 */
export const generateGiftNote = async (items: CartItem[], occasion: string): Promise<string> => {
  const itemsList = items.map(i => i.name).join(', ');
  
  try {
    // Instantiate SDK right before the call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a warm and creative gift note for a ${occasion} gift. The gift contains: ${itemsList}. Keep it short and sweet.`,
    });
    return response.text || `Happy ${occasion}! Hope you enjoy this gift.`;
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Happy ${occasion}! Hope you enjoy this gift.`;
  }
};
