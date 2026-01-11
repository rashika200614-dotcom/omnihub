
import { GoogleGenAI, Type } from "@google/genai";
import { Category, Priority } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function processSmartInput(input: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Parse the following user input and determine if it's an expense, income, a note, or a task. 
    Return a JSON object matching the requested schema.
    
    User Input: "${input}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "One of 'expense', 'income', 'note', or 'task'",
          },
          data: {
            type: Type.OBJECT,
            properties: {
              // Expense/Income fields
              amount: { type: Type.NUMBER },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
              source: { type: Type.STRING, description: "For income, the source of money" },
              // Note fields
              title: { type: Type.STRING },
              content: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              // Task fields
              priority: { type: Type.STRING, description: "Low, Medium, High" },
              dueDate: { type: Type.STRING, description: "ISO format date if specified" },
            },
          },
        },
        required: ["type", "data"],
      },
    },
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return null;
  }
}
