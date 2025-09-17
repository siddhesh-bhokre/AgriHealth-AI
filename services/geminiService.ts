import { GoogleGenAI, Chat, Type, Part } from "@google/genai";
import { SYSTEM_PROMPT } from '../constants';
import { LanguageCode } from '../types';

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

interface AIResponse {
    aiText: string;
    detectedLanguage: LanguageCode;
}

interface ImageData {
    mimeType: string;
    data: string; // base64 encoded string
}

export const initializeChat = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_PROMPT,
      // NOTE: JSON mode (responseMimeType) is not compatible with multimodal inputs.
      // The system prompt is now solely responsible for ensuring JSON output.
    },
  });
};

export const sendMessageToAI = async (
    message: string, 
    language: LanguageCode, 
    image?: ImageData
): Promise<AIResponse> => {
  if (!chat) {
    initializeChat();
  }

  try {
    const requestPayload = JSON.stringify({
      language_code: language,
      query: message || "Please analyze this image and provide a detailed report.",
    });
    
    const parts: Part[] = [{ text: requestPayload }];
    if (image) {
        parts.push({
            inlineData: {
                mimeType: image.mimeType,
                data: image.data,
            }
        });
    }
    
    // FIX: The `sendMessage` method expects an object with a `message` property containing the parts.
    const response = await chat!.sendMessage({ message: parts });
    const jsonText = response.text.trim();
    
    let jsonString = jsonText;
    if (jsonText.startsWith('```json')) {
      jsonString = jsonText.slice(7, -3).trim();
    } else if (jsonText.startsWith('`')) {
      jsonString = jsonText.slice(1,-1).trim();
    }

    const parsed = JSON.parse(jsonString);

    const aiText = parsed.response_text || "I'm sorry, I couldn't generate a proper response.";
    const detectedLanguage = (parsed.response_language_code as LanguageCode) || LanguageCode.ENGLISH;
    
    return { aiText, detectedLanguage };

  } catch (error) {
    console.error("Error sending message to AI or parsing response:", error);
    let errorMessage = "An unknown error occurred while communicating with the AI. The model may have returned an invalid format.";
    if (error instanceof Error) {
        errorMessage = `Error: ${error.message}. Please check your API key and network connection.`;
    }
    // Return a structured error response
    return {
        aiText: errorMessage,
        detectedLanguage: LanguageCode.ENGLISH
    };
  }
};