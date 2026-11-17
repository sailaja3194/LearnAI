import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function testGemini() {
    try {
        const response = await ai.models.generateContent({
            model: process.env.AI_MODEL,
            contents: "Give me a simple example of recursion."
        });

        console.log(response.text);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

testGemini();