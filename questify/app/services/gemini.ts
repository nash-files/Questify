import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const visionModel = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });
const textModel = genAI.getGenerativeModel({ model: 'gemini-pro' });

export const analyzeImage = async (base64Image: string) => {
  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: 'image/jpeg',
    },
  };

  const prompt = "What's in this picture?";

  const result = await visionModel.generateContent([prompt, imagePart]);
  const response = await result.response;
  const text = response.text();
  return text;
};

export const getQuestSuggestions = async (interests: string[]) => {
  const prompt = `Generate a list of 5 quest ideas for a user interested in ${interests.join(', ')}.`;

  const result = await textModel.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  return text;
};
