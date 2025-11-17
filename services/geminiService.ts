
import { GoogleGenAI } from "@google/genai";
import { AiTone, AiLength } from "../types";

// Initialize the Google GenAI client, assuming API_KEY is set in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCaption = async (
  tone: AiTone,
  length: AiLength,
  language: string,
  topic: string
): Promise<string> => {
  const lengthPrompt = {
    [AiLength.SHORT]: "around 20 words",
    [AiLength.MEDIUM]: "around 50 words",
    [AiLength.LONG]: "around 100 words",
  }[length];

  const prompt = `Generate a ${tone.toLowerCase()} Instagram caption in ${language}. The caption should be ${lengthPrompt} long and be about "${topic}". Also, generate 5-7 relevant hashtags. Format the response as: \n\n[Your Caption Here]\n\n#hashtag1 #hashtag2 #hashtag3`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating caption with Gemini API:", error);
    return "An error occurred while generating the caption. Please try again.";
  }
};
