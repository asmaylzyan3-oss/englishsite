import { GoogleGenAI, Modality } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
};

const base64ToGenerativePart = (base64Data: string, mimeType: string) => {
    return {
      inlineData: {
        data: base64Data,
        mimeType: mimeType,
      },
    };
};


export const generateBaseImage = async (subjectName: string): Promise<{ base64: string, mimeType: string }> => {
    try {
        const result = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `A simple, cute cartoon of a ${subjectName} for a child's vocabulary app. White background, vibrant colors, friendly expression.`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: '1:1',
            },
        });
        
        if (result.generatedImages && result.generatedImages.length > 0) {
            const image = result.generatedImages[0];
            return { base64: image.image.imageBytes, mimeType: 'image/png' };
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating base image:", error);
        throw error;
    }
};

export const editImage = async (
    baseImage: { base64: string, mimeType: string },
    subjectName: string,
    modifierName: string
): Promise<{ base64: string, mimeType: string }> => {
    try {
        const imagePart = base64ToGenerativePart(baseImage.base64, baseImage.mimeType);
        
        const prompt = `Make the ${subjectName} ${modifierName}. Keep the same simple, cute cartoon style for a child's app. The background should remain white.`;

        const result: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [
                    imagePart,
                    { text: prompt },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });
        
        for (const part of result.candidates[0].content.parts) {
            if (part.inlineData) {
                return { base64: part.inlineData.data, mimeType: part.inlineData.mimeType };
            }
        }

        throw new Error("API did not return an image.");
    } catch (error) {
        console.error("Error editing image:", error);
        throw error;
    }
};
