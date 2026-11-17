
import { GoogleGenAI } from '@google/genai';

export async function askAI(messages) {
  const key = process.env.GEMINI_API_KEY;

  if (!key) {
    throw new Error('Gemini API key is missing.');
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error('Please enter a question.');
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: key
    });

    const prompt = messages
      .map((message) => {
        const role =
          message.role === 'assistant' ? 'Assistant' : 'Student';

        return `${role}: ${message.content}`;
      })
      .join('\n\n');

    const response = await ai.models.generateContent({
      model: process.env.AI_MODEL || 'gemini-3.8-flash',
      contents: prompt
    });

    const answer = response.text;

    if (!answer) {
      throw new Error('Gemini returned an empty response.');
    }

    return answer;

  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}
