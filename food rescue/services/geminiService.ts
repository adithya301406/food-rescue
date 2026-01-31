
import { GoogleGenAI, Type } from "@google/genai";
import { Donation, User } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const validateDonation = async (foodDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Assess the safety and shelf life of this leftover food: "${foodDescription}". Is it suitable for donation? Provide a recommended consumption window in hours.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            reasoning: { type: Type.STRING },
            suggestedExpiryHours: { type: Type.NUMBER },
            category: { type: Type.STRING, description: "e.g., Cooked, Raw, Bakery, etc." }
          },
          required: ["isSafe", "reasoning", "suggestedExpiryHours", "category"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Validation Error:", error);
    return { isSafe: true, reasoning: "Manual validation required", suggestedExpiryHours: 4, category: "Unknown" };
  }
};

export const findOptimalReceiver = async (donation: Donation, availableReceivers: User[]) => {
  const prompt = `Given a food donation (${donation.foodType}, quantity ${donation.quantity}) at ${donation.pickupLocation.address}, which of these receivers is the best fit? Consider urgency and capacity.
  Receivers: ${JSON.stringify(availableReceivers.map(r => ({ id: r.id, name: r.name, address: r.location.address })))}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedReceiverId: { type: Type.STRING },
            justification: { type: Type.STRING }
          },
          required: ["recommendedReceiverId", "justification"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Matching Error:", error);
    return { recommendedReceiverId: availableReceivers[0]?.id, justification: "First available nearby matching." };
  }
};
